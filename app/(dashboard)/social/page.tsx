import { Heart, MessageSquare, Share2, Award, User } from 'lucide-react';

export default function SocialFeed() {
  const posts = [
    {
      author: 'Jane Doe',
      time: '2 hours ago',
      content: 'Crushed standard volume load thresholds on deadlifts this afternoon. 210 kg absolute maximum validated. Thanks @Coach Marcus!',
      image: null,
      likes: 24,
      comments: 6,
    },
    {
      author: 'Alex Rivera',
      time: '6 hours ago',
      content: 'Morning meal preparation completed. Caloric targets matching macronutrient quotas cleanly for the next 72 hours.',
      image: null,
      likes: 18,
      comments: 2,
    }
  ];

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white">Platform Social Feed</h1>
        <p className="text-neutral-400">A mutually encouraging space maximizing collective motivation.</p>
      </div>

      <div className="bg-card border border-border rounded-xl p-4">
        <textarea
          className="w-full bg-background border border-border rounded-md px-3.5 py-2 text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-primary mb-3"
          placeholder="Share your latest biological metrics or workout achievements..."
        />
        <div className="flex justify-between items-center">
          <button className="text-xs text-primary hover:underline">Add metric attachment</button>
          <button className="bg-primary hover:bg-primary/90 text-white font-semibold text-xs px-4 py-2 rounded-md transition-colors">
            Post Update
          </button>
        </div>
      </div>

      <div className="space-y-6">
        {posts.map((post, idx) => (
          <div key={idx} className="bg-card border border-border rounded-xl p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="bg-primary/20 p-2.5 rounded-full">
                <User className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-bold text-white text-sm">{post.author}</p>
                <p className="text-xs text-neutral-500">{post.time}</p>
              </div>
            </div>
            <p className="text-sm text-neutral-300 leading-relaxed">{post.content}</p>
            <div className="flex gap-6 pt-3 border-t border-border text-xs text-neutral-400">
              <button className="flex items-center gap-1.5 hover:text-primary"><Heart className="h-4 w-4" /> {post.likes}</button>
              <button className="flex items-center gap-1.5 hover:text-primary"><MessageSquare className="h-4 w-4" /> {post.comments}</button>
              <button className="flex items-center gap-1.5 hover:text-primary"><Share2 className="h-4 w-4" /> Share</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
