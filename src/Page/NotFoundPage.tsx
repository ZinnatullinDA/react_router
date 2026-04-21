import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <article className="article">
      <h1 className="article__title">
        404 — Страница не найдена
      </h1>
      <p className="article__paragraph">
        Такой страницы не существует.
      </p>
      <Link
        className="menu__item menu__item-active"
        to="/"
      >
        На главную
      </Link>
    </article>
  )
}
