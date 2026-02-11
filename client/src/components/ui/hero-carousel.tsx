import { useState, useEffect, useRef, useCallback } from "react";
import { ChevronLeft, ChevronRight, Play, Pause } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useTranslation } from "react-i18next";

interface CarouselSlide {
  id: string;
  type: 'hero' | 'video' | 'testimonial';
  title: string;
  subtitle?: string;
  content?: string;
  mediaUrl?: string;
  mediaType?: 'video' | 'image';
  author?: string;
  ctaText?: string;
  ctaAction?: () => void;
}

interface HeroCarouselProps {
  slides: CarouselSlide[];
  autoPlay?: boolean;
  interval?: number;
  showControls?: boolean;
}

export function HeroCarousel({ 
  slides, 
  autoPlay = true, 
  interval = 6000, 
  showControls = true 
}: HeroCarouselProps) {
  const { t } = useTranslation();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [isPaused, setIsPaused] = useState(false);
  
  // Touch handling state
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  const minSwipeDistance = 50;

  useEffect(() => {
    if (!isPlaying || isPaused || slides.length <= 1) return;

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, interval);

    return () => clearInterval(timer);
  }, [isPlaying, isPaused, slides.length, interval]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const goToPrevious = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleMouseEnter = () => {
    setIsPaused(true);
  };

  const handleMouseLeave = () => {
    setIsPaused(false);
  };

  // Touch event handlers for swipe support
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    touchEndX.current = null;
    touchStartX.current = e.targetTouches[0].clientX;
  }, []);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  }, []);

  const handleTouchEnd = useCallback(() => {
    if (!touchStartX.current || !touchEndX.current) return;
    
    const distance = touchStartX.current - touchEndX.current;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      goToNext();
    } else if (isRightSwipe) {
      goToPrevious();
    }
  }, []);

  const renderSlideContent = (slide: CarouselSlide) => {
    switch (slide.type) {
      case 'hero':
        return (
          <div className="text-center space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-6xl font-bold font-serif text-white mb-6" data-testid="text-hero-title">
                {slide.title}
              </h1>
              {slide.subtitle && (
                <p className="text-xl lg:text-2xl text-gray-100 max-w-4xl mx-auto leading-relaxed" data-testid="text-hero-subtitle">
                  {slide.subtitle}
                </p>
              )}
            </div>
            
            {slide.ctaText && (
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg" 
                  className="bg-white text-primary-600 hover:bg-gray-100 px-8 py-4 text-lg font-medium"
                  onClick={slide.ctaAction}
                  data-testid="button-hero-cta"
                >
                  {slide.ctaText}
                </Button>
              </div>
            )}
          </div>
        );

      case 'video':
        return (
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-left space-y-6">
              <h2 className="text-3xl lg:text-4xl font-bold font-serif text-white" data-testid="text-video-title">
                {slide.title}
              </h2>
              {slide.content && (
                <p className="text-lg text-gray-100 leading-relaxed" data-testid="text-video-content">
                  {slide.content}
                </p>
              )}
              {slide.author && (
                <p className="text-sm text-gray-300 font-medium" data-testid="text-video-author">
                  — {slide.author}
                </p>
              )}
              {slide.ctaText && slide.ctaAction && (
                <Button 
                  size="lg" 
                  className="bg-white text-primary-600 hover:bg-gray-100 px-8 py-4 text-lg font-medium"
                  onClick={slide.ctaAction}
                  data-testid="button-video-cta"
                >
                  {slide.ctaText}
                </Button>
              )}
            </div>
            
            <div 
              className="relative aspect-video rounded-lg overflow-hidden shadow-2xl bg-black/50 flex items-center justify-center cursor-pointer group transition-transform duration-200 hover:scale-105"
              onClick={() => window.open('https://www.homecentertx.org/testimonials', '_blank')}
              data-testid="clickable-video-placeholder"
            >
              <div className="text-center space-y-4">
                <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center mx-auto group-hover:bg-white/30 transition-colors">
                  <Play className="h-10 w-10 text-white ml-1" />
                </div>
                <p className="text-white font-medium">Click to watch testimonial videos</p>
              </div>
            </div>
          </div>
        );

      case 'testimonial':
        return (
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-left space-y-6">
              <h2 className="text-3xl lg:text-4xl font-bold font-serif text-white" data-testid="text-testimonial-title">
                {slide.title}
              </h2>
              {slide.content && (
                <blockquote className="text-lg text-gray-100 leading-relaxed italic border-l-4 border-white pl-6" data-testid="text-testimonial-content">
                  "{slide.content}"
                </blockquote>
              )}
              {slide.author && (
                <p className="text-lg text-gray-200 font-medium" data-testid="text-testimonial-author">
                  — {slide.author}
                </p>
              )}
            </div>
            
            <div className="relative">
              {slide.mediaUrl && slide.mediaType === 'image' && (
                <div 
                  className="cursor-pointer group"
                  onClick={() => window.open('https://www.homecentertx.org/testimonials', '_blank')}
                  data-testid="clickable-testimonial-image"
                >
                  <img
                    src={slide.mediaUrl}
                    alt={slide.title}
                    className="w-full h-96 object-cover rounded-lg shadow-2xl transition-transform duration-200 group-hover:scale-105 group-hover:shadow-3xl"
                    data-testid="img-testimonial"
                  />
                </div>
              )}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  if (!slides.length) return null;

  return (
    <div 
      className="relative min-h-screen bg-gradient-to-br from-primary-600 to-primary-800 flex items-center justify-center overflow-hidden"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      data-testid="container-hero-carousel"
    >
      {/* Background overlay */}
      <div className="absolute inset-0 bg-black/20" />
      
      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="transition-all duration-1000 ease-in-out">
          {renderSlideContent(slides[currentSlide])}
        </div>
      </div>

      {/* Navigation arrows */}
      {showControls && slides.length > 1 && (
        <>
          <Button
            variant="ghost"
            size="sm"
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20 p-3"
            onClick={goToPrevious}
            data-testid="button-carousel-previous"
          >
            <ChevronLeft className="h-6 w-6" />
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20 p-3"
            onClick={goToNext}
            data-testid="button-carousel-next"
          >
            <ChevronRight className="h-6 w-6" />
          </Button>
        </>
      )}

      {/* Play/Pause control */}
      {showControls && slides.length > 1 && (
        <Button
          variant="ghost"
          size="sm"
          className="absolute bottom-20 right-4 text-white hover:bg-white/20 p-3"
          onClick={togglePlayPause}
          data-testid="button-carousel-play-pause"
        >
          {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
        </Button>
      )}

      {/* Slide indicators */}
      {slides.length > 1 && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-3">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide 
                  ? 'bg-white scale-125' 
                  : 'bg-white/50 hover:bg-white/70'
              }`}
              onClick={() => goToSlide(index)}
              data-testid={`button-slide-${index}`}
            />
          ))}
        </div>
      )}

      {/* Slide counter */}
      {slides.length > 1 && (
        <div className="absolute bottom-20 left-4 text-white/80 text-sm" data-testid="text-slide-counter">
          {currentSlide + 1} / {slides.length}
        </div>
      )}
    </div>
  );
}