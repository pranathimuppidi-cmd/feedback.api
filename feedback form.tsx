import { useState } from "react";
import { GraduationCap, ShoppingBag, Coffee, Utensils } from "lucide-react";
import CategoryCard from "@/components/CategoryCard";
import FeedbackModal from "@/components/FeedbackModal";
import SuccessModal from "@/components/SuccessModal";
import { toast } from "sonner";

const categories = [
  { title: "Faculty", icon: GraduationCap },
  { title: "xMall", icon: ShoppingBag },
  { title: "Cafeteria", icon: Coffee },
  { title: "Food Court", icon: Utensils },
];

const Index = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleCategoryClick = (category: string) => {
    setSelectedCategory(category);
  };

  const handleFeedbackSubmit = (data: { name: string; email: string; feedback: string }) => {
    // Here you would normally send this to your backend/database
    console.log("Feedback submitted:", { category: selectedCategory, ...data });
    
    setSelectedCategory(null);
    setShowSuccess(true);
  };

  const handleRatingSubmit = (rating: number) => {
    console.log("Rating submitted:", rating);
    toast.success("Thank you for rating your experience!");
  };

  return (
    <div className="min-h-screen gradient-bg relative overflow-hidden">
      {/* Floating decorative elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl animate-float" />
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-white/10 rounded-full blur-xl animate-float" style={{ animationDelay: "3s" }} />
      
      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="text-center mb-16 animate-scale-in">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Decide Your Feedback
          </h1>
          <p className="text-xl text-white/80">
            Select a category to share your thoughts
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {categories.map((category, index) => (
            <div
              key={category.title}
              style={{ animationDelay: `${index * 0.1}s` }}
              className="animate-scale-in"
            >
              <CategoryCard
                title={category.title}
                icon={category.icon}
                onClick={() => handleCategoryClick(category.title)}
              />
            </div>
          ))}
        </div>
      </div>

      <FeedbackModal
        isOpen={selectedCategory !== null}
        onClose={() => setSelectedCategory(null)}
        category={selectedCategory || ""}
        onSubmit={handleFeedbackSubmit}
      />

      <SuccessModal
        isOpen={showSuccess}
        onClose={() => setShowSuccess(false)}
        onRatingSubmit={handleRatingSubmit}
      />
    </div>
  );
};

export default Index;
