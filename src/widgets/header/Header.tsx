// Виджет шапки сайта.
// Содержит логотип, навигационные ссылки и кнопку переключения темы.
export const Header = () => {
    return (
        <header className='header'>
            <div className='container header-inner'>
              {/* Логотип / название сайта */}
              <h1 className='logo'>MiniBlog</h1>

              {/* Навигационное меню */}
              <nav className='nav'>
                <a href='#' className='nav-link'>Home</a>
                <a href='#' className='nav-link'>Posts</a>
                <a href='#' className='nav-link'>About</a>
                <a href='#' className='nav-link'>Submit</a>
              </nav>

              {/* Кнопка переключения тёмного режима */}
              <button className='btn'>Dark Mode</button>
            </div>
        </header>
    )
}