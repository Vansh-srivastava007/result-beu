import { AlertCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface ErrorDisplayProps {
  error: {
    error: string;
    message: string;
    reasons: string[];
    specificReason?: string;
  };
}

export default function ErrorDisplay({ error }: ErrorDisplayProps) {
  return (
    <Card className="bg-white rounded-lg shadow-sm border border-error-red mb-6">
      <CardContent className="p-4">
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0">
            <AlertCircle className="w-5 h-5 text-error-red mt-0.5" />
          </div>
          <div className="flex-1">
            <h3 className="text-error-red font-medium text-sm mb-3">
              The results for a Registration Number cannot be found because of any of the following reasons:
            </h3>
            
            <ul className="space-y-2 text-sm text-text-primary">
              {error.reasons.map((reason, index) => (
                <li key={index} className="flex items-start space-x-2">
                  <span className="w-1.5 h-1.5 bg-text-primary rounded-full mt-2 flex-shrink-0"></span>
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}