import React, { useMemo } from "react";
import { Helmet } from "react-helmet";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { Send } from "lucide-react";

import { useTranslation } from "../helpers/translations";
import {
  Form,
  useForm,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "../components/Form";
import { Input } from "../components/Input";
import { Textarea } from "../components/Textarea";
import { Button } from "../components/Button";
import styles from "./contacto.module.css";

const API_URL = "https://pixelbytes-minimalapi-bjhugkfrd0d2fqct.brazilsouth-01.azurewebsites.net/contacto";

/**
 * Custom error class for API errors that may contain a detail message from the server.
 */
class APIError extends Error {
  constructor(message: string, public detail?: string) {
    super(message);
    this.name = "APIError";
  }
}

export default function ContactoPage() {
  const t = useTranslation();

  // Define schema with localized error messages
  const contactSchema = useMemo(() => {
    return z.object({
      name: z.string().min(1, { message: t.contact_name_required }),
      email: z
        .string()
        .min(1, { message: t.contact_email_required })
        .email({ message: t.contact_email_invalid }),
      message: z.string().min(1, { message: t.contact_message_required }),
    });
  }, [t]);

  type ContactFormData = z.infer<typeof contactSchema>;

  const defaultValues: ContactFormData = {
    name: "",
    email: "",
    message: "",
  };

  const form = useForm({
    defaultValues,
    schema: contactSchema,
  });

  const mutation = useMutation({
    mutationFn: async (data: ContactFormData) => {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      console.log(`Contact form response status: ${response.status}`);
      console.log(`Content-Type: ${response.headers.get("content-type")}`);

      if (!response.ok) {
        try {
          const errorData = await response.json();
          const detail = errorData?.detail;
          console.error("API error response:", { status: response.status, errorData });
          throw new APIError(`Network response was not ok: ${response.status}`, detail);
        } catch (parseError) {
          if (parseError instanceof APIError) {
            throw parseError;
          }
          console.error("Failed to parse error response:", parseError);
          throw new Error(`Network response was not ok: ${response.status}`);
        }
      }

      // Check if response has content before parsing JSON
      const contentLength = response.headers.get("content-length");
      const contentType = response.headers.get("content-type");
      
      if (contentLength === "0" || !contentType?.includes("application/json")) {
        console.log("Response has no content or is not JSON, returning empty object");
        return {};
      }

      try {
        const responseData = await response.json();
        console.log("Contact form response:", responseData);
        return responseData;
      } catch (error) {
        console.error("Failed to parse JSON response:", error);
        // If JSON parsing fails, return empty object (treat as success if status was 200)
        return {};
      }
    },
    onSuccess: () => {
      toast.success(t.contact_success);
      form.setValues(defaultValues);
    },
    onError: (error) => {
      console.error("Submission error:", error);
      const detailMessage =
        error instanceof APIError && error.detail
          ? error.detail
          : t.contact_error;
      toast.error(detailMessage);
    },
  });

  const onSubmit = (data: ContactFormData) => {
    mutation.mutate(data);
  };

  return (
    <div className={styles.container}>
      <Helmet>
        <title>{t.contact_title} | Pixelbytes</title>
        <meta name="description" content={t.contact_subtitle} />
      </Helmet>

      <div className={styles.contentWrapper}>
        <div className={styles.header}>
          <h1 className={styles.subtitle}>{t.contact_subtitle}</h1>
        </div>

        <div className={styles.formCard}>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className={styles.form}>
              <FormItem name="name">
                <FormLabel>{t.contact_name_label}</FormLabel>
                <FormControl>
                  <Input
                    placeholder={t.contact_name_placeholder}
                    value={form.values.name}
                    onChange={(e) =>
                      form.setValues((prev) => ({ ...prev, name: e.target.value }))
                    }
                    disabled={mutation.isPending}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>

              <FormItem name="email">
                <FormLabel>{t.contact_email_label}</FormLabel>
                <FormControl>
                  <Input
                    type="email"
                    placeholder={t.contact_email_placeholder}
                    value={form.values.email}
                    onChange={(e) =>
                      form.setValues((prev) => ({ ...prev, email: e.target.value }))
                    }
                    disabled={mutation.isPending}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>

              <FormItem name="message">
                <FormLabel>{t.contact_message_label}</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder={t.contact_message_placeholder}
                    value={form.values.message}
                    onChange={(e) =>
                      form.setValues((prev) => ({ ...prev, message: e.target.value }))
                    }
                    disabled={mutation.isPending}
                    rows={5}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>

              <div className={styles.actions}>
                <Button
                  type="submit"
                  disabled={mutation.isPending}
                  className={styles.submitButton}
                >
                  {mutation.isPending ? (
                    t.contact_sending
                  ) : (
                    <>
                      {t.contact_submit} <Send size={16} />
                    </>
                  )}
                </Button>
              </div>
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
}