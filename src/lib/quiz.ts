import type { Quiz } from './tests'
import type { ui } from './locale'

type Result = { id: string; title: string; right: number; count: number; name?: string }
type AppData = { quizzes: Quiz[]; t: ReturnType<typeof ui>; test?: string; home: string }

function element<T extends HTMLElement = HTMLElement>(id: string): T {
  return document.getElementById(id) as T
}

const { quizzes, t, test, home }: AppData = JSON.parse(element('app-data').textContent ?? '{}')
const dialog = element<HTMLDialogElement>('quiz')
const results = element<HTMLDialogElement>('results')
const form = element<HTMLFormElement>('question-form')
const choices = element('choices')
const progress = element<HTMLProgressElement>('progress')
const next = element<HTMLButtonElement>('next')
const previous = element<HTMLButtonElement>('previous')
const startQuiz = quizzes.find((quiz) => quiz.id === test)
const answers = new Map<number, number>()
let index = 0
let timer: number | undefined
let deadline = 0
let currentQuiz: Quiz | undefined
let currentResult: Result | undefined

document.querySelector<HTMLSelectElement>('[data-language]')?.addEventListener('change', (event) => {
  location.assign((event.currentTarget as HTMLSelectElement).value)
})

function renderQuestion(quiz: Quiz) {
  const question = quiz.questions[index]
  const prompt = element('prompt')
  element('quiz-name').textContent = quiz.title
  element('position').textContent = `${index + 1} / ${quiz.questions.length}`
  progress.max = quiz.questions.length
  progress.value = answers.size
  prompt.textContent = question.prompt
  choices.replaceChildren(...question.choices.map((choice, position) => {
    const label = document.createElement('label')
    label.className = 'answer'
    const input = document.createElement('input')
    input.type = 'radio'
    input.name = 'answer'
    input.value = String(position)
    input.required = true
    input.checked = answers.get(index) === position
    const letter = document.createElement('span')
    letter.className = 'answer-letter'
    letter.textContent = String.fromCharCode(65 + position)
    const text = document.createElement('span')
    text.textContent = choice
    label.append(input, letter, text)
    return label
  }))
  previous.disabled = index === 0
  next.textContent = index === quiz.questions.length - 1 ? t.finish : t.next
  next.disabled = !answers.has(index)
  prompt.focus()
}

function renderResult(result: Result, editable: boolean) {
  currentResult = result
  const accuracy = Math.round(100 * result.right / result.count)
  const url = new URL(home, location.href)
  url.searchParams.set('certificate', JSON.stringify(result))
  element('invalid').hidden = true
  element('certificate').hidden = false
  element('share').hidden = false
  element('name-form').hidden = !editable
  element('result-title').textContent = result.title
  const recipient = element('recipient')
  recipient.textContent = result.name ?? ''
  recipient.hidden = !result.name
  element('score').textContent = `${accuracy}%`
  element('accuracy').textContent = `${t.score} · ${result.right}/${result.count} ${t.correct}`
  const bar = document.createElement('progress')
  bar.className = 'progress'
  bar.max = result.count
  bar.value = result.right
  bar.setAttribute('aria-label', `${result.title} — ${accuracy}%`)
  const caption = document.createElement('p')
  caption.textContent = `${result.title} · ${accuracy}%`
  element('chart').replaceChildren(caption, bar)

  const encoded = encodeURIComponent(url.href)
  const links = {
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encoded}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encoded}`,
    x: `https://twitter.com/intent/tweet?url=${encoded}&text=${encodeURIComponent(`GMAT Lab · ${result.title} · ${accuracy}%`)}`
  }
  for (const [platform, href] of Object.entries(links)) {
    document.querySelector<HTMLAnchorElement>(`[data-share="${platform}"]`)!.href = href
  }
  const shareUrl = element<HTMLInputElement>('share-url')
  shareUrl.value = url.href
  shareUrl.hidden = true
  if (!results.open) results.showModal()
}

function finish() {
  const quiz = currentQuiz
  if (!quiz) return
  currentQuiz = undefined
  window.clearInterval(timer)
  const right = quiz.questions.filter((question, position) => answers.get(position) === question.correct).length
  dialog.close('finished')
  renderResult({ id: quiz.id, title: quiz.title, right, count: quiz.questions.length }, true)
}

function tick() {
  const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000))
  element('timer').textContent = `${Math.floor(remaining / 60)}:${String(remaining % 60).padStart(2, '0')}`
  if (!remaining) finish()
}

function readResult(raw: string): Result {
  const result = JSON.parse(raw) as Result
  if (!result || typeof result.id !== 'string' || result.id.length > 200 ||
      typeof result.title !== 'string' || !result.title || result.title.length > 250 ||
      !Number.isInteger(result.count) || result.count < 1 || result.count > 10000 ||
      !Number.isInteger(result.right) || result.right < 0 || result.right > result.count ||
      (result.name !== undefined && (typeof result.name !== 'string' || result.name.length > 70))) {
    throw new Error(t.invalid)
  }
  return { id: result.id, title: result.title, count: result.count, right: result.right, name: result.name }
}

choices.addEventListener('change', (event) => {
  const input = event.target as HTMLInputElement
  answers.set(index, Number(input.value))
  progress.value = answers.size
  next.disabled = false
})
previous.addEventListener('click', () => {
  if (currentQuiz && index > 0) {
    index--
    renderQuestion(currentQuiz)
  }
})
form.addEventListener('submit', (event) => {
  event.preventDefault()
  if (!currentQuiz || !answers.has(index)) return
  if (index === currentQuiz.questions.length - 1 || Date.now() >= deadline) {
    finish()
  } else {
    index++
    renderQuestion(currentQuiz)
  }
})
dialog.addEventListener('close', () => {
  window.clearInterval(timer)
  if (dialog.returnValue !== 'finished') location.assign(home + '#practice')
})
element('name-form').addEventListener('submit', (event) => {
  event.preventDefault()
  if (!currentResult) return
  const name = String(new FormData(event.currentTarget as HTMLFormElement).get('recipient') ?? '').trim()
  renderResult({ ...currentResult, name: name || undefined }, true)
})
element('copy').addEventListener('click', async () => {
  const input = element<HTMLInputElement>('share-url')
  const button = element('copy')
  try {
    await navigator.clipboard.writeText(input.value)
    button.textContent = t.copied
    window.setTimeout(() => { button.textContent = t.copy }, 1800)
  } catch {
    input.hidden = false
    input.select()
  }
})
element('print').addEventListener('click', () => window.print())

const shared = new URLSearchParams(location.search).get('certificate')
if (shared !== null) {
  try {
    renderResult(readResult(shared), false)
  } catch {
    for (const id of ['certificate', 'share', 'name-form']) element(id).hidden = true
    element('invalid').hidden = false
    results.setAttribute('aria-labelledby', 'invalid')
    results.showModal()
  }
} else if (startQuiz) {
  currentQuiz = startQuiz
  deadline = Date.now() + 45 * 60 * 1000
  dialog.showModal()
  renderQuestion(startQuiz)
  tick()
  timer = window.setInterval(tick, 250)
}
