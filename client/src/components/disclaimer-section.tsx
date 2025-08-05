import { Card, CardContent } from "@/components/ui/card";

export default function DisclaimerSection() {
  return (
    <Card className="bg-accent-grey rounded-lg border border-border-grey mb-6">
      <CardContent className="p-4">
        <h3 className="text-sm font-medium text-text-primary mb-2">Disclaimer:</h3>
        <p className="text-xs text-text-primary leading-relaxed">
          The results published are provisional and subject to change after post publication 
          scrutiny by University. The university shall not be held responsible for any 
          inadvertent error that may have crept into the results being displayed.
        </p>
      </CardContent>
    </Card>
  );
}