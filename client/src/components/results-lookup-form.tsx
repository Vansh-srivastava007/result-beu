import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Loader2 } from "lucide-react";

interface ResultsLookupFormProps {
  onLookup: (registrationNumber: string) => void;
  isLoading: boolean;
}

export default function ResultsLookupForm({ onLookup, isLoading }: ResultsLookupFormProps) {
  const [registrationNumber, setRegistrationNumber] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const trimmedNumber = registrationNumber.trim();
    if (!trimmedNumber) {
      setError("Registration number is required");
      return;
    }
    
    setError("");
    onLookup(trimmedNumber);
  };

  return (
    <Card className="bg-white rounded-lg shadow-sm border border-border-grey mb-6">
      <div className="bg-accent-grey px-4 py-3 rounded-t-lg border-b border-border-grey">
        <h2 className="text-lg font-medium text-text-primary">
          Results for B.Tech. 1<sup>st</sup> Semester Examination, 2025
        </h2>
      </div>
      
      <CardContent className="p-4">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label 
              htmlFor="registrationNumber" 
              className="block text-sm font-medium text-text-primary mb-2"
            >
              Enter your Registration Number:
            </Label>
            <Input
              type="text"
              id="registrationNumber"
              value={registrationNumber}
              onChange={(e) => setRegistrationNumber(e.target.value)}
              className="w-full px-3 py-2 border border-border-grey rounded-md focus:outline-none focus:ring-2 focus:ring-institutional-blue focus:border-institutional-blue text-sm"
              placeholder="Enter Registration Number"
              disabled={isLoading}
            />
            {error && (
              <p className="text-error-red text-xs mt-1">{error}</p>
            )}
          </div>
          
          <Button
            type="submit"
            disabled={isLoading}
            className="w-full bg-institutional-blue text-white py-2 px-4 rounded-md font-medium text-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-institutional-blue focus:ring-offset-2 transition-colors disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Searching...
              </>
            ) : (
              "Show Result"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}