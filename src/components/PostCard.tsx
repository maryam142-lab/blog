import  { Link } from 'react-router-dom';
import { Calendar, User, ThumbsUp, MessageCircle } from 'lucide-react';

export interface Post {
  id: number;
  title: string;
  content: string;
  excerpt: string;
  image?: string;
  author: string;
  category: string;
  tags: string[];
  createdAt: string;
  likes: number;
  comments: number;
}

interface  PostCardProps {
  post: Post;
  showActions?: boolean;
  onEdit?: (id: number) => void;
  onDelete?: (id: number) => void;
} 

export default function PostCard({ post }: PostCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      {post.image && (
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-48 object-cover"
        />
      )}
      <div className="p-6">
        <div className="flex items-center text-sm text-gray-500 mb-2">
          <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">
            {post.category}
          </span>
        </div>
        
        <h3 className="text-xl font-semibold text-gray-900 mb-2 hover:text-blue-600">
          <Link to={`/post/${post.id}`}>{post.title}</Link>
        </h3>
        
        <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>
        
        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <User className="w-4 h-4 mr-1" />
              {post.author}
            </div>
            <div className="flex items-center">
              <Calendar className="w-4 h-4 mr-1" />
              {new Date(post.createdAt).toLocaleDateString()}
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="flex items-center">
              <ThumbsUp className="w-4 h-4 mr-1" />
              {post.likes}
            </div>
            <div className="flex items-center">
              <MessageCircle className="w-4 h-4 mr-1" />
              {post.comments}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
 