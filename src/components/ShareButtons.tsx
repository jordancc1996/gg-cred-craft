import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import {
  Facebook,
  Twitter,
  Linkedin,
  MessageCircle,
  Share2,
  Check,
  Sparkles,
  Bot,
} from "lucide-react";

interface ShareButtonsProps {
  url: string;
  title: string;
  excerpt: string;
  onShare?: (platform: string) => void;
}

type CopiedState = "chatgpt" | "claude" | null;

const ShareButtons = ({ url, title, excerpt, onShare }: ShareButtonsProps) => {
  const [copied, setCopied] = useState<CopiedState>(null);
  const { toast } = useToast();

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  const encodedExcerpt = encodeURIComponent(excerpt);

  const socialPlatforms = [
    {
      name: "Facebook",
      icon: Facebook,
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      color: "hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2]",
      ariaLabel: "Share on Facebook",
    },
    {
      name: "X",
      icon: Twitter,
      url: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
      color: "hover:bg-[#000000] hover:text-white hover:border-[#000000]",
      ariaLabel: "Share on X (Twitter)",
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      color: "hover:bg-[#0A66C2] hover:text-white hover:border-[#0A66C2]",
      ariaLabel: "Share on LinkedIn",
    },
    {
      name: "Reddit",
      icon: () => (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
          <path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z"/>
        </svg>
      ),
      url: `https://www.reddit.com/submit?url=${encodedUrl}&title=${encodedTitle}`,
      color: "hover:bg-[#FF4500] hover:text-white hover:border-[#FF4500]",
      ariaLabel: "Share on Reddit",
    },
    {
      name: "Pinterest",
      icon: () => (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
          <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z"/>
        </svg>
      ),
      url: `https://pinterest.com/pin/create/button/?url=${encodedUrl}&description=${encodedExcerpt}`,
      color: "hover:bg-[#E60023] hover:text-white hover:border-[#E60023]",
      ariaLabel: "Share on Pinterest",
    },
    {
      name: "WhatsApp",
      icon: MessageCircle,
      url: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
      color: "hover:bg-[#25D366] hover:text-white hover:border-[#25D366]",
      ariaLabel: "Share on WhatsApp",
      isWhatsApp: true,
    },
  ];

  const handleSocialShare = (platform: typeof socialPlatforms[0]) => {
    onShare?.(platform.name);
    
    if (platform.isWhatsApp) {
      // Use direct navigation for WhatsApp to avoid CORS issues
      window.location.href = platform.url;
    } else {
      window.open(platform.url, "_blank", "noopener,noreferrer,width=600,height=400");
    }
  };

  const handleAIShare = async (aiPlatform: "chatgpt" | "claude") => {
    const prompt = aiPlatform === "chatgpt"
      ? `I just read this article and would love your thoughts on it:\n\nTitle: "${title}"\n\nExcerpt: "${excerpt}"\n\nURL: ${url}\n\nCan you summarize the key points and provide your main takeaways?`
      : `I'd like you to analyze this article I just read:\n\nTitle: "${title}"\n\nExcerpt: "${excerpt}"\n\nURL: ${url}\n\nPlease provide a concise summary and highlight the most important takeaways.`;

    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(aiPlatform);
      onShare?.(aiPlatform === "chatgpt" ? "ChatGPT" : "Claude");
      
      toast({
        title: "Copied to clipboard!",
        description: `Prompt ready for ${aiPlatform === "chatgpt" ? "ChatGPT" : "Claude"}`,
      });

      setTimeout(() => setCopied(null), 2000);
    } catch (err) {
      toast({
        title: "Failed to copy",
        description: "Please try again",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="mt-12 pt-8 border-t border-border">
      {/* Social Share Section */}
      <div className="mb-8">
        <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground mb-4">
          <Share2 className="w-5 h-5" />
          Share this article
        </h3>
        <div className="flex flex-wrap gap-3">
          {socialPlatforms.map((platform) => {
            const Icon = platform.icon;
            return (
              <button
                key={platform.name}
                onClick={() => handleSocialShare(platform)}
                className={`
                  inline-flex items-center gap-2 px-4 py-2.5 rounded-md
                  bg-card border border-border text-foreground
                  transition-all duration-300 ease-out
                  ${platform.color}
                  focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2
                `}
                aria-label={platform.ariaLabel}
              >
                <Icon className="w-5 h-5" />
                <span className="hidden sm:inline text-sm font-medium">
                  {platform.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* AI Share Section */}
      <div>
        <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground mb-4">
          <Sparkles className="w-5 h-5" />
          Discuss with AI
        </h3>
        <div className="flex flex-wrap gap-3">
          {/* ChatGPT Button */}
          <button
            onClick={() => handleAIShare("chatgpt")}
            className={`
              inline-flex items-center gap-2 px-4 py-2.5 rounded-md
              bg-card border border-border text-foreground
              transition-all duration-300 ease-out
              hover:bg-[#10A37F] hover:text-white hover:border-[#10A37F]
              focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2
            `}
            aria-label="Copy prompt for ChatGPT"
          >
            {copied === "chatgpt" ? (
              <Check className="w-5 h-5" />
            ) : (
              <Bot className="w-5 h-5" />
            )}
            <span className="hidden sm:inline text-sm font-medium">
              {copied === "chatgpt" ? "Copied!" : "Share to ChatGPT"}
            </span>
            <span className="sm:hidden text-sm font-medium">
              {copied === "chatgpt" ? "✓" : ""}
            </span>
          </button>

          {/* Claude Button */}
          <button
            onClick={() => handleAIShare("claude")}
            className={`
              inline-flex items-center gap-2 px-4 py-2.5 rounded-md
              bg-card border border-border text-foreground
              transition-all duration-300 ease-out
              hover:bg-[#D97757] hover:text-white hover:border-[#D97757]
              focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2
            `}
            aria-label="Copy prompt for Claude"
          >
            {copied === "claude" ? (
              <Check className="w-5 h-5" />
            ) : (
              <Sparkles className="w-5 h-5" />
            )}
            <span className="hidden sm:inline text-sm font-medium">
              {copied === "claude" ? "Copied!" : "Share to Claude"}
            </span>
            <span className="sm:hidden text-sm font-medium">
              {copied === "claude" ? "✓" : ""}
            </span>
          </button>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          Copy a formatted prompt to discuss this article with AI assistants.
        </p>
      </div>
    </div>
  );
};

export default ShareButtons;
