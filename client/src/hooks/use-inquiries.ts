import { useMutation } from "@tanstack/react-query";
import { api } from "@shared/routes";
import type { InquiryInput } from "@shared/routes";

export function useCreateInquiry() {
  return useMutation({
    mutationFn: async (data: InquiryInput) => {
      // Validate inputs strictly against schema before sending
      const validated = api.inquiries.create.input.parse(data);
      
      const res = await fetch(api.inquiries.create.path, {
        method: api.inquiries.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
      });
      
      if (!res.ok) {
        if (res.status === 400) {
          const error = api.inquiries.create.responses[400].parse(await res.json());
          throw new Error(error.message || "Invalid system parameters provided.");
        }
        throw new Error("System fault: Channel failed to open.");
      }
      
      return api.inquiries.create.responses[201].parse(await res.json());
    }
  });
}
