import  { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Calendar, User as UserIcon, ThumbsUp, MessageCircle } from 'lucide-react';
import { User } from '../App';
import { Post as PostType } from '../components/PostCard';

interface PostProps {
  user: User | null;
}

interface Comment {
  id: number;
  author: string;
  content: string;
  createdAt: string;
}

export default function Post({ user }: PostProps) {
  const { id } = useParams();
  const [post, setPost] = useState<PostType | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    // Mock data - replace with API call
    const mockPost: PostType = {
      id: 1,
      title: "The Future of Modern Writing",
      content: `In today's digital age, the way we write and consume content has fundamentally changed. From traditional typewriters to modern digital platforms, the evolution of writing technology has shaped not only how we create content but also how we think about storytelling itself.

The rise of blogging platforms, social media, and digital publishing has democratized writing like never before. Anyone with an internet connection can now share their thoughts with a global audience. This accessibility has led to an explosion of diverse voices and perspectives that might never have been heard in traditional publishing models.

However, with this democratization comes new challenges. The abundance of content means that writers must work harder to capture and maintain their audience's attention. The skills required for effective digital writing often differ from traditional writing, emphasizing shorter paragraphs, engaging headlines, and multimedia integration.

Looking forward, we can expect to see even more innovation in how we create and consume written content. Artificial intelligence is already beginning to assist writers with everything from grammar checking to content generation. Voice-to-text technology is becoming more sophisticated, potentially changing how we approach the writing process itself.

The future of writing will likely be more collaborative, interactive, and multimedia-rich than ever before. Writers who can adapt to these changing technologies while maintaining their unique voice and perspective will thrive in this new landscape.`,
      excerpt: "Exploring how technology is changing the way we write and share stories.",
      image: "https://images.unsplash.com/photo-1605978539462-6d2a9623af19?ixid=M3w3MjUzNDh8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBibG9nJTIwd3JpdGluZyUyMHRlY2hub2xvZ3l8ZW58MHx8fHwxNzYxMTYyOTAyfDA&ixlib=rb-4.1.0&fit=fillmax&h=600&w=1200",
      author: "John Doe",
      category: "Technology",
      tags: ["writing", "technology", "future"],
      createdAt: "2024-01-15",
      likes: 42,
      comments: 8
    };

    const mockComments: Comment[] = [
      {
        id: 1,
        author: "Jane Smith",
        content: "Great insights! I completely agree about the democratization of writing.",
        createdAt: "2024-01-16"
      },
      {
        id: 2,
        author: "Mike Johnson",
        content: "The point about AI assistance is particularly interesting. It's exciting to see where this goes.",
        createdAt: "2024-01-17"
      }
    ];

    setPost(mockPost);
    setComments(mockComments);
  }, [id]);

  const handleLike = () => {
    setLiked(!liked);
    // Mock API call to toggle like
  };

  const handleComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !newComment.trim()) return;

    const comment: Comment = {
      id: Date.now(),
      author: user.username,
      content: newComment,
      createdAt: new Date().toISOString().split('T')[0]
    };

    setComments([...comments, comment]);
    setNewComment('');
  };

  if (!post) {
    return <div className="max-w-4xl mx-auto mt-8 px-4">Loading...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto mt-8 px-4">
      <article className="bg-white rounded-lg shadow-md overflow-hidden">
        {post.image && (
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-64 object-cover"
          />
        )}
        
        <div className="p-8">
          <div className="mb-4">
            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
              {post.category}
            </span>
          </div>
          
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{post.title}</h1>
          
          <div className="flex items-center text-sm text-gray-500 mb-6">
            <div className="flex items-center mr-6">
              <UserIcon className="w-4 h-4 mr-2" />
              {post.author}
            </div>
            <div className="flex items-center">
              <Calendar className="w-4 h-4 mr-2" />
              {new Date(post.createdAt).toLocaleDateString()}
            </div>
          </div>
          
          <div className="prose max-w-none mb-8">
            {post.content.split('\n\n').map((paragraph, index) => (
              <p key={index} className="mb-4 text-gray-700 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
          
          <div className="flex items-center space-x-4 pt-6 border-t">
            <button
              onClick={handleLike}
              className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors ${
                liked 
                  ? 'bg-blue-100 text-blue-700' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <ThumbsUp className="w-4 h-4" />
              <span>{post.likes + (liked ? 1 : 0)}</span>
            </button>
            
            <div className="flex items-center space-x-2 text-gray-700">
              <MessageCircle className="w-4 h-4" />
              <span>{comments.length} comments</span>
            </div>
          </div>
        </div>
      </article>

      <div className="mt-8 bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-semibold mb-4">Comments</h3>
        
        {user && (
          <form onSubmit={handleComment} className="mb-6">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Write a comment..."
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <button
              type="submit"
              className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              Post Comment
            </button>
          </form>
        )}
        
        <div className="space-y-4">
          {comments.map(comment => (
            <div key={comment.id} className="border-b pb-4">
              <div className="flex items-center text-sm text-gray-500 mb-2">
                <UserIcon className="w-4 h-4 mr-1" />
                <span className="font-medium">{comment.author}</span>
                <span className="mx-2">•</span>
                <span>{new Date(comment.createdAt).toLocaleDateString()}</span>
              </div>
              <p className="text-gray-700">{comment.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
 