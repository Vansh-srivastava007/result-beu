import { useState } from "react";
import UniversityHeader from "@/components/university-header";
import ResultsLookupForm from "@/components/results-lookup-form";
import ErrorDisplay from "@/components/error-display";
import DisclaimerSection from "@/components/disclaimer-section";
import UniversityFooter from "@/components/university-footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, Printer } from "lucide-react";

interface ResultError {
  error: string;
  message: string;
  reasons: string[];
  specificReason?: string;
}

interface StudentResult {
  name: string;
  registrationNumber: string;
  course: string;
  semester: string;
  college: string;
  resultStatus: string;
}

export default function ResultsPortal() {
  const [error, setError] = useState<ResultError | null>(null);
  const [result, setResult] = useState<StudentResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleResultsLookup = async (registrationNumber: string) => {
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch('/api/results/lookup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ registrationNumber }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        setError(errorData);
        return;
      }

      const data = await response.json();
      setResult(data.student);
    } catch (err) {
      setError({
        error: 'network_error',
        message: 'Network error occurred',
        reasons: ['Please check your internet connection and try again.']
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-text-primary flex flex-col">
      <UniversityHeader />
      
      <main className="container mx-auto px-4 py-6 max-w-md flex-1">
        <ResultsLookupForm 
          onLookup={handleResultsLookup} 
          isLoading={isLoading}
        />

        {error && <ErrorDisplay error={error} />}

        {result && (
          <Card className="bg-white rounded-lg shadow-sm border border-border-grey mb-6">
            <div className="bg-green-50 px-4 py-3 rounded-t-lg border-b border-border-grey">
              <h2 className="text-lg font-medium text-text-primary">
                Result Found - B.Tech. 1<sup>st</sup> Semester Examination, 2025
              </h2>
            </div>
            
            <CardContent className="p-4">
              <div className="space-y-3 text-sm">
                <div>
                  <span className="font-medium">Name:</span> {result.name}
                </div>
                <div>
                  <span className="font-medium">Registration Number:</span> {result.registrationNumber}
                </div>
                <div>
                  <span className="font-medium">Course:</span> {result.course}
                </div>
                <div>
                  <span className="font-medium">Semester:</span> {result.semester}
                </div>
                <div>
                  <span className="font-medium">College:</span> {result.college}
                </div>
                <div>
                  <span className="font-medium">Status:</span> 
                  <span className="ml-1 text-green-600 font-medium">Results Available</span>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {result && (
          <div className="space-y-3 mb-6">
            <Button 
              variant="outline" 
              className="w-full bg-white border border-border-grey text-text-primary hover:bg-accent-grey"
            >
              <Download className="w-4 h-4 mr-2" />
              Download Result
            </Button>
            <Button 
              variant="outline"
              className="w-full bg-white border border-border-grey text-text-primary hover:bg-accent-grey"
            >
              <Printer className="w-4 h-4 mr-2" />
              Print Result
            </Button>
          </div>
        )}

        <DisclaimerSection />
      </main>

      <UniversityFooter />
    </div>
  );
}
