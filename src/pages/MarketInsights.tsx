import { Edit3, Plus, Clock, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";

const MarketInsights = () => {
  const [blogPosts, setBlogPosts] = useState([
    {
      id: 1,
      title: "Phoenix Market Outlook: Strong Growth Expected Through 2024",
      excerpt: "Comprehensive analysis of Phoenix real estate trends, population growth drivers, and investment opportunities in the Arizona market.",
      content: "The Phoenix real estate market continues to show remarkable resilience and growth potential. With strong job market expansion in the tech sector and continued population influx from other states, we expect sustained demand through 2024. Key factors include limited housing inventory, new construction permits increasing by 15%, and corporate relocations driving high-end property demand...",
      date: "December 15, 2024",
      readTime: "8 min read",
      author: "Market Analysis Team",
      featured: true,
      image: "/api/placeholder/600/400"
    },
    {
      id: 2,
      title: "Philadelphia Investment Properties: Historic Neighborhoods Show Strong Returns",
      excerpt: "Analysis of rental yields and appreciation rates in Philadelphia's most sought-after historic districts.",
      content: "Philadelphia's historic neighborhoods continue to attract both local and out-of-state investors, with properties in areas like Rittenhouse Square and Society Hill showing consistent 6-8% annual appreciation...",
      date: "December 10, 2024",
      readTime: "6 min read",
      author: "Investment Research Team",
      featured: false,
      image: "/api/placeholder/400/300"
    }
  ]);
  
  const [newPost, setNewPost] = useState({
    title: "",
    content: ""
  });

  const handleCreatePost = () => {
    if (newPost.title && newPost.content) {
      const post = {
        id: Date.now(),
        title: newPost.title,
        excerpt: newPost.content.substring(0, 150) + "...",
        content: newPost.content,
        date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
        readTime: Math.ceil(newPost.content.split(' ').length / 200) + " min read",
        author: "Market Analysis Team",
        featured: false,
        image: "/api/placeholder/400/300"
      };
      setBlogPosts([post, ...blogPosts]);
      setNewPost({ title: "", content: "" });
    }
  };

  return (
    <div className="min-h-screen bg-luxury-cream">
      <div className="section-padding">
        <div className="container-luxury">
          <div className="text-center mb-12">
            <h1 className="heading-xl mb-6">Market Insights & Resources</h1>
            <p className="body-lg text-muted-foreground max-w-3xl mx-auto">
              Stay informed with the latest insights, success stories, and expert guidance on 
              your real estate investment journey in Phoenix, Arizona and Philadelphia, Pennsylvania.
            </p>
          </div>

          <div className="space-y-8">
            <Card className="border-0 bg-background shadow-elegant">
              <CardHeader>
                <CardTitle className="heading-md flex items-center gap-2">
                  <Edit3 className="w-5 h-5 text-primary" />
                  Create New Blog Post
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Post Title</label>
                  <Input
                    placeholder="Enter blog post title..."
                    value={newPost.title}
                    onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Content</label>
                  <Textarea
                    placeholder="Write your market insights blog post content here..."
                    rows={8}
                    value={newPost.content}
                    onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                  />
                </div>
                <Button onClick={handleCreatePost} className="btn-luxury flex items-center gap-2">
                  <Plus className="w-4 h-4" />
                  Publish Post
                </Button>
              </CardContent>
            </Card>

            {/* Featured Post */}
            {blogPosts.find(post => post.featured) && (
              <div className="mb-12">
                {(() => {
                  const featuredPost = blogPosts.find(post => post.featured);
                  return (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                      <div className="relative h-96 rounded-sm overflow-hidden">
                        <img 
                          src={featuredPost?.image} 
                          alt={featuredPost?.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="space-y-4">
                        <Badge variant="secondary" className="text-xs font-medium">
                          Featured Post
                        </Badge>
                        <h3 className="heading-lg">{featuredPost?.title}</h3>
                        <p className="body-elegant text-muted-foreground">
                          {featuredPost?.excerpt}
                        </p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>{featuredPost?.date}</span>
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            <span>{featuredPost?.readTime}</span>
                          </div>
                        </div>
                        <Button variant="outline" className="group">
                          Read More
                          <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}

            {/* Recent Posts Grid */}
            <div>
              <h2 className="heading-lg mb-8">Recent Posts</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {blogPosts.filter(post => !post.featured).map((post) => (
                  <Card key={post.id} className="border-0 bg-background shadow-elegant hover:shadow-lg transition-all duration-300 group">
                    <div className="relative h-48 overflow-hidden rounded-t-sm">
                      <img 
                        src={post.image} 
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <CardContent className="p-6 space-y-4">
                      <div className="space-y-2">
                        <h3 className="heading-sm line-clamp-2 group-hover:text-primary transition-colors">
                          {post.title}
                        </h3>
                        <p className="body-elegant text-muted-foreground line-clamp-3">
                          {post.excerpt}
                        </p>
                      </div>
                      
                      <div className="flex items-center justify-between text-sm text-muted-foreground pt-2 border-t border-border">
                        <span>{post.date}</span>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{post.readTime}</span>
                        </div>
                      </div>
                      
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                      >
                        Read More
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketInsights;