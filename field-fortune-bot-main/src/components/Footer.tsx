import React from "react";
import { Link } from "react-router-dom";
import { Sprout, Github, Linkedin } from "lucide-react";

const Footer: React.FC = () => {
  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto py-10">
        <div className="grid gap-8 md:grid-cols-3 items-start">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Sprout className="h-5 w-5 text-green-600" />
              <span className="font-semibold">Field Fortune Bot</span>
            </div>
            <p className="text-sm text-muted-foreground max-w-sm">
              AI-driven tools for yield prediction, rotation planning, irrigation scheduling, and early pest detection.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/features" className="text-muted-foreground hover:text-foreground">Features</Link></li>
              <li><Link to="/dashboard" className="text-muted-foreground hover:text-foreground">Yield Calculator</Link></li>
              <li><Link to="/analyzer" className="text-muted-foreground hover:text-foreground">Crop Analyzer</Link></li>
              <li><Link to="/chatbot" className="text-muted-foreground hover:text-foreground">AI Assistant</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Connect</h4>
            <div className="flex gap-3">
              <a href="#" aria-label="GitHub" className="inline-flex items-center justify-center h-9 w-9 rounded-md border hover:bg-muted">
                <Github className="h-4 w-4" />
              </a>
              <a href="#" aria-label="LinkedIn" className="inline-flex items-center justify-center h-9 w-9 rounded-md border hover:bg-muted">
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between border-t pt-6 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Field Fortune Bot. All rights reserved.</p>
          <div className="space-x-4">
            <a href="#" className="hover:text-foreground">Privacy</a>
            <a href="#" className="hover:text-foreground">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
