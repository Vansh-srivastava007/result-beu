import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { resultLookupSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Results lookup endpoint
  app.post("/api/results/lookup", async (req, res) => {
    try {
      const { registrationNumber } = resultLookupSchema.parse(req.body);
      
      const student = await storage.getStudentByRegistrationNumber(registrationNumber);
      
      if (!student) {
        return res.status(404).json({
          error: "registration_not_found",
          message: "Registration number not found",
          reasons: [
            "You may have entered a Wrong Registration Number.",
            "Your Registration Number does not belong to B.Tech.",
            "Your College may not have sent the Internal/Practical Assessment marks to the University. Please contact your college in this case.",
            "Your Result is on HOLD due some reasons.",
            "In case of any typological error or discrepancy, the student is required to report at their respective college for necessary intimation to the University."
          ]
        });
      }

      if (!student.resultsAvailable) {
        let specificReason = "";
        switch (student.resultStatus) {
          case "hold":
            specificReason = "Your Result is on HOLD due some reasons.";
            break;
          case "missing_assessment":
            specificReason = "Your College may not have sent the Internal/Practical Assessment marks to the University. Please contact your college in this case.";
            break;
          default:
            specificReason = "Results are not yet available for your registration number.";
        }

        return res.status(404).json({
          error: "results_not_available",
          message: "Results not available",
          specificReason,
          reasons: [
            "You may have entered a Wrong Registration Number.",
            "Your Registration Number does not belong to B.Tech.",
            "Your College may not have sent the Internal/Practical Assessment marks to the University. Please contact your college in this case.",
            "Your Result is on HOLD due some reasons.",
            "In case of any typological error or discrepancy, the student is required to report at their respective college for necessary intimation to the University."
          ]
        });
      }

      return res.json({
        success: true,
        student: {
          name: student.name,
          registrationNumber: student.registrationNumber,
          course: student.course,
          semester: student.semester,
          college: student.college,
          resultStatus: student.resultStatus
        }
      });

    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({
          error: "validation_error",
          message: "Invalid input data",
          details: error.errors
        });
      }

      console.error("Results lookup error:", error);
      return res.status(500).json({
        error: "internal_error",
        message: "An internal server error occurred"
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
