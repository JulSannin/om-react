// Глобальные стили приложения
import './App.css';

// Виджет шапки сайта (навигация, логотип, кнопка темы)
import { Header } from './widgets/header/Header';

// Виджет списка постов с поиском и загрузкой данных
import { Posts } from './widgets/posts/Posts';

// Корневой компонент приложения.
// Собирает layout: шапка + основной контент.
function App() {
  return (
    // Обёртка всего приложения
    <div className='app'>
      {/* Шапка: логотип, навигация */}
      <Header />

      <main className='main'>
        {/* Список постов с поиском (данные грузятся из API) */}
        <Posts />
      </main>
    </div>
  )
}

export default App