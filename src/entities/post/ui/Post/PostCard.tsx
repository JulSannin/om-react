// Тип данных поста, используется для типизации пропса
import { PostType } from '../../model/types'

// Пропсы компонента: принимает один объект поста
interface PostProps {
    post: PostType;
}

// Компонент карточки поста.
// Отображает заголовок, тело поста и ссылку "Читать далее".
export const PostCard = ({ post }: PostProps) => {
    return (
        <article className='post'>
            {/* Заголовок поста */}
            <h3 className='post-title'>{post.title}</h3>

            {/* Тело / краткое содержание поста */}
            <p className='post-content'>{post.body}</p>

            {/* Ссылка для перехода к полному тексту (пока заглушка) */}
            <a href='#'>Читать далее</a>
        </article>
    )
}