import { PostType } from "../../entities/post/model/types";

// Статические тестовые данные постов.
// Использовались на этапе разработки до подключения реального API.
// Сейчас приложение загружает посты с https://jsonplaceholder.typicode.com/posts
export const postsData: PostType[] = [
  {
    id: '1',
    title: 'Первый пост',
    body: 'Это мой первый пост в MiniBlog. Я рад начать это путешествие!',
  },
  {
    id: '2',
    title: 'Второй пост',
    body: 'Сегодня я хочу поделиться своими мыслями о React и его преимуществах.',
  },
  {
    id: '3',
    title: 'Третий пост',
    body: 'Сегодня я хочу поделиться своими мыслями о TypeScript и его преимуществах.',
  },
];