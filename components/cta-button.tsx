import { Button } from "@/components/ui/button"
import { Download, ArrowRight } from "lucide-react"

interface CTAButtonProps {
  variant?: "primary" | "secondary"
  size?: "default" | "lg"
  className?: string
}

export function CTAButton({ variant = "primary", size = "default", className = "" }: CTAButtonProps) {
  const isPrimary = variant === "primary"

  return (
    <Button
      asChild
      size={size}
      className={`${
        isPrimary
          ? "bg-primary hover:bg-primary/90 text-primary-foreground"
          : "bg-secondary hover:bg-secondary/90 text-secondary-foreground"
      } ${className}`}
    >
      <a href="https://juwa777.com" target="_blank" rel="noopener noreferrer">
        {isPrimary ? (
          <>
            <Download className="mr-2 h-4 w-4" />
            Download Juwa777
          </>
        ) : (
          <>
            Play Now
            <ArrowRight className="ml-2 h-4 w-4" />
          </>
        )}
      </a>
    </Button>
  )
}
