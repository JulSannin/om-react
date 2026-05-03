import React, { useEffect, useState, useRef } from 'react';

// Тип данных поста (id, title, body)
import { PostType } from '../../entities/post/model/types';

// Компонент карточки одного поста
import { PostCard } from '../../entities/post/ui/Post/PostCard';

// Стили для сообщения "нет постов"
const styles = { marginTop: '1rem', color: '#888' }

// Виджет Posts — главный блок с постами.
// Загружает посты из внешнего API, показывает строку поиска
// и отфильтрованный список карточек.
export const Posts = () => {
  // Текущая строка поиска
  const [search, setSearch] = useState('');

  // Массив постов, загруженных с сервера
  const [jsonposts, setJsonPosts] = useState<PostType[]>([]);

  // Флаг загрузки данных
  const [loading, setLoading] = useState(false);

  // Сообщение об ошибке (если запрос не удался)
  const [error, setError] = useState('');

  // Обработчик изменения поля поиска
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  }

  // Ref на поле поиска — чтобы автоматически сфокусировать его после загрузки постов
  const inputRef = useRef<HTMLInputElement>(null);

  // При монтировании компонента загружаем посты с JSONPlaceholder API
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        setError('');

        const res = await fetch('https://jsonplaceholder.typicode.com/posts');

        if (!res.ok) {
          throw new Error('Ошибка при загрузке постов');
        }

        const data = await res.json();
        setJsonPosts(data);

        // После загрузки фокусируемся на поле поиска
        inputRef.current?.focus();
      } catch (error) {
        console.error('Ошибка при загрузке постов:', error);
        setError((error as Error).message);
      } finally {
        setLoading(false);
      }
    }

    fetchPosts();
  }, []) // [] — запускается только один раз при монтировании

  // Если произошла ошибка — показываем сообщение
  if (error) return <p style={{ color: 'red' }}>{error}</p>

  // Фильтрация постов по полю поиска (по заголовку и телу поста, без учёта регистра)
  const filteredPosts = jsonposts.filter(
    post =>
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.body.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className='container'>
      <h2>Добро пожаловать в MiniBlog</h2>

      {/* Поле поиска, привязано к ref для автофокуса */}
      <input
        type='text'
        placeholder='Поиск постов...'
        className='search-input'
        value={search}
        onChange={handleSearch}
        ref={inputRef}
      />

      <section className='posts'>
        {/* Если данные ещё не загрузились — показываем "нет постов" */}
        {jsonposts.length === 0 && !loading && <p style={styles}>Постов нет</p>}

        {/* Список отфильтрованных карточек или индикатор загрузки */}
        {filteredPosts.length > 0
          ? filteredPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))
          : <p style={styles}>Загрузка...</p>
        }
      </section>
    </div>
  )
}