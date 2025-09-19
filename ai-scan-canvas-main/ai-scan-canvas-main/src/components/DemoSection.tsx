import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Upload, Image, CheckCircle, Loader2 } from "lucide-react";

const DemoSection = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [results, setResults] = useState<any[]>([]);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedImage(e.target?.result as string);
        simulateAnalysis();
      };
      reader.readAsDataURL(file);
    }
  };

  const simulateAnalysis = () => {
    setIsAnalyzing(true);
    setResults([]);
    
    // Simulate AI processing
    setTimeout(() => {
      setResults([
        { object: "Person", confidence: 98.5, color: "text-success" },
        { object: "Laptop", confidence: 94.2, color: "text-accent" },
        { object: "Coffee Cup", confidence: 87.9, color: "text-primary" },
        { object: "Desk", confidence: 82.3, color: "text-muted-foreground" }
      ]);
      setIsAnalyzing(false);
    }, 2000);
  };

  return (
    <section id="demo" className="py-32 bg-muted/20">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-card border border-border mb-6">
            <Image className="w-4 h-4 text-primary mr-2" />
            <span className="text-sm font-medium">Interactive Demo</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            See AI in
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"> Action</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Upload any image and watch our AI identify objects, people, and scenes in real-time. 
            Experience the power of intelligent image recognition.
          </p>
        </div>

        {/* Demo Interface */}
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Upload Section */}
            <Card className="bg-gradient-card border-border/50">
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold mb-6">Upload Your Image</h3>
                
                {!uploadedImage ? (
                  <div className="border-2 border-dashed border-border rounded-lg p-12 text-center hover:border-primary/50 transition-colors">
                    <label htmlFor="image-upload" className="cursor-pointer">
                      <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-lg font-medium mb-2">Drop your image here</p>
                      <p className="text-sm text-muted-foreground mb-4">or click to browse</p>
                      <Button variant="outline" className="pointer-events-none">
                        Choose File
                      </Button>
                    </label>
                    <input
                      id="image-upload"
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="relative rounded-lg overflow-hidden">
                      <img 
                        src={uploadedImage} 
                        alt="Uploaded" 
                        className="w-full h-64 object-cover"
                      />
                      {isAnalyzing && (
                        <div className="absolute inset-0 bg-background/80 flex items-center justify-center">
                          <div className="text-center">
                            <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto mb-2" />
                            <p className="text-sm font-medium">Analyzing image...</p>
                          </div>
                        </div>
                      )}
                    </div>
                    <Button 
                      variant="outline" 
                      onClick={() => {
                        setUploadedImage(null);
                        setResults([]);
                      }}
                      className="w-full"
                    >
                      Upload Different Image
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Results Section */}
            <Card className="bg-gradient-card border-border/50">
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold mb-6">Detection Results</h3>
                
                {results.length === 0 && !isAnalyzing ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                      <Image className="w-8 h-8 text-muted-foreground" />
                    </div>
                    <p className="text-muted-foreground">Upload an image to see AI detection results</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {results.map((result, index) => (
                      <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-background/50 border border-border/50">
                        <div className="flex items-center space-x-3">
                          <CheckCircle className={`w-5 h-5 ${result.color}`} />
                          <span className="font-medium">{result.object}</span>
                        </div>
                        <div className="text-right">
                          <span className={`font-bold ${result.color}`}>
                            {result.confidence}%
                          </span>
                          <p className="text-xs text-muted-foreground">confidence</p>
                        </div>
                      </div>
                    ))}
                    
                    {results.length > 0 && (
                      <div className="mt-6 p-4 rounded-lg bg-success/10 border border-success/20">
                        <p className="text-sm text-success font-medium">
                          ✨ Analysis complete! {results.length} objects detected with high confidence.
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Call to Action */}
          <div className="text-center mt-12">
            <Button variant="hero" size="lg" className="text-lg px-8 py-4">
              Get Full API Access
            </Button>
            <p className="text-sm text-muted-foreground mt-4">
              Start with 1,000 free API calls. No credit card required.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DemoSection;