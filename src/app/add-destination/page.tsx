"use client";

import { CheckCircle2, Plus, X } from "lucide-react";
import { useState } from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { toast, Toast } from "@/components/ui/toast";
import { getTokenFromClient } from "@/lib/getTokenFromClient";

const categories = [
  "Beach",
  "Mountain",
  "City",
  "Cultural",
  "Adventure",
  "Island",
];

type FormValues = {
  destinationName: string;
  country: string;
  category: string;
  price: string;
  duration: string;
  departureDate: string;
  imageUrl: string;
  description: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
  destinationName: "",
  country: "",
  category: "",
  price: "",
  duration: "",
  departureDate: "",
  imageUrl: "",
  description: "",
};

const fieldIds: Record<keyof FormValues, string> = {
  destinationName: "destination-name",
  country: "country",
  category: "category",
  price: "price",
  duration: "duration",
  departureDate: "departure-date",
  imageUrl: "image-url",
  description: "description",
};

const inputClassName =
  "h-10 rounded-md border-transparent bg-muted/60 px-3 text-sm placeholder:text-muted-foreground/70 focus-visible:border-ring focus-visible:bg-background";

export default function AddDestinationPage() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedPackage, setSubmittedPackage] = useState<string | null>(null);

  const updateValue = (field: keyof FormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setSubmittedPackage(null);
  };

  const handleTextChange =
    (field: keyof FormValues) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      updateValue(field, event.target.value);

  const handleCancel = () => {
    setValues(initialValues);
    setErrors({});
    setSubmittedPackage(null);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const newErrors: FormErrors = {};

    if (!values.destinationName.trim()) {
      newErrors.destinationName = "Destination name is required.";
    }
    if (!values.country.trim()) {
      newErrors.country = "Country is required.";
    }
    if (!values.category) {
      newErrors.category = "Please select a category.";
    }
    if (!values.price.trim()) {
      newErrors.price = "Price is required.";
    } else if (
      Number.isNaN(Number(values.price)) ||
      Number(values.price) <= 0
    ) {
      newErrors.price = "Enter a price greater than 0.";
    }
    if (!values.duration.trim()) {
      newErrors.duration = "Duration is required.";
    }
    if (!values.departureDate) {
      newErrors.departureDate = "Departure date is required.";
    }
    if (!values.imageUrl.trim()) {
      newErrors.imageUrl = "Image URL is required.";
    } else {
      try {
        const url = new URL(values.imageUrl.trim());
        if (url.protocol !== "http:" && url.protocol !== "https:") {
          newErrors.imageUrl = "Enter a valid http or https image URL.";
        }
      } catch {
        newErrors.imageUrl = "Enter a valid image URL.";
      }
    }
    if (!values.description.trim()) {
      newErrors.description = "Description is required.";
    }

    setErrors(newErrors);
    setSubmittedPackage(null);

    const firstInvalidField = (
      Object.keys(fieldIds) as Array<keyof FormValues>
    ).find((field) => newErrors[field]);

    if (firstInvalidField) {
      document.getElementById(fieldIds[firstInvalidField])?.focus();
      return;
    }

    const newPackage = {
      destinationName: values.destinationName.trim(),
      country: values.country.trim(),
      category: values.category,
      price: Number(values.price),
      duration: values.duration.trim(),
      departureDate: values.departureDate,
      imageUrl: values.imageUrl.trim(),
      description: values.description.trim(),
    };

    console.log("Submitting new travel package:", newPackage);
    setSubmittedPackage(newPackage.destinationName);
    setValues(initialValues);
    const token = await getTokenFromClient();
    const res = await fetch(`http://localhost:5000/add-destination`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newPackage),
    });
    console.log(res);
    if (res.ok) {
      toast.add({
        type: "success",
        description: "Travel package added successfully.",
      });
    }
  };

  return (
    <section className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 sm:py-12">
      <h1 className="font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
        Add New Travel Package
      </h1>

      <Card className="mx-auto mt-8 w-full max-w-xl shadow-sm">
        <CardContent>
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <Field className="gap-1.5">
              <FieldLabel
                htmlFor="destination-name"
                className="text-[13px] font-medium"
              >
                Destination Name
              </FieldLabel>
              <Input
                id="destination-name"
                name="destinationName"
                placeholder="Bali Paradise"
                value={values.destinationName}
                onChange={handleTextChange("destinationName")}
                aria-invalid={!!errors.destinationName}
                aria-describedby={
                  errors.destinationName ? "destination-name-error" : undefined
                }
                className={inputClassName}
              />
              <FieldError
                id="destination-name-error"
                errors={
                  errors.destinationName
                    ? [{ message: errors.destinationName }]
                    : []
                }
              />
            </Field>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field className="gap-1.5">
                <FieldLabel
                  htmlFor="country"
                  className="text-[13px] font-medium"
                >
                  Country
                </FieldLabel>
                <Input
                  id="country"
                  name="country"
                  placeholder="Indonesia"
                  value={values.country}
                  onChange={handleTextChange("country")}
                  aria-invalid={!!errors.country}
                  aria-describedby={
                    errors.country ? "country-error" : undefined
                  }
                  className={inputClassName}
                />
                <FieldError
                  id="country-error"
                  errors={errors.country ? [{ message: errors.country }] : []}
                />
              </Field>

              <Field className="gap-1.5">
                <FieldLabel
                  htmlFor="category"
                  className="text-[13px] font-medium"
                >
                  Category
                </FieldLabel>
                <Select
                  name="category"
                  value={values.category || null}
                  onValueChange={(value) =>
                    value && updateValue("category", value)
                  }
                >
                  <SelectTrigger
                    id="category"
                    aria-invalid={!!errors.category}
                    aria-describedby={
                      errors.category ? "category-error" : undefined
                    }
                    className="h-10 w-full rounded-md border-transparent bg-muted/60 px-3 text-sm data-placeholder:text-muted-foreground/70 *:data-[slot=select-value]:text-sm"
                  >
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FieldError
                  id="category-error"
                  errors={errors.category ? [{ message: errors.category }] : []}
                />
              </Field>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field className="gap-1.5">
                <FieldLabel htmlFor="price" className="text-[13px] font-medium">
                  Price $USD
                </FieldLabel>
                <InputGroup
                  aria-invalid={!!errors.price}
                  className="h-10 rounded-md border-transparent bg-muted/60 px-3 transition-colors has-[[data-slot=input-group-control]:focus-visible]:border-ring has-[[data-slot=input-group-control]:focus-visible]:bg-background"
                >
                  <InputGroupAddon align="inline-start" className="py-0 pl-0">
                    <InputGroupText className="text-sm text-muted-foreground/70">
                      $
                    </InputGroupText>
                  </InputGroupAddon>
                  <InputGroupInput
                    id="price"
                    name="price"
                    type="number"
                    min="0"
                    step="0.01"
                    inputMode="decimal"
                    placeholder="e.g., 1299"
                    value={values.price}
                    onChange={handleTextChange("price")}
                    aria-invalid={!!errors.price}
                    aria-describedby={errors.price ? "price-error" : undefined}
                    className="px-0 text-sm"
                  />
                </InputGroup>
                <FieldError
                  id="price-error"
                  errors={errors.price ? [{ message: errors.price }] : []}
                />
              </Field>

              <Field className="gap-1.5">
                <FieldLabel
                  htmlFor="duration"
                  className="text-[13px] font-medium"
                >
                  Duration
                </FieldLabel>
                <Input
                  id="duration"
                  name="duration"
                  placeholder="e.g., 7 Days/6 Nights"
                  value={values.duration}
                  onChange={handleTextChange("duration")}
                  aria-invalid={!!errors.duration}
                  aria-describedby={
                    errors.duration ? "duration-error" : undefined
                  }
                  className={inputClassName}
                />
                <FieldError
                  id="duration-error"
                  errors={errors.duration ? [{ message: errors.duration }] : []}
                />
              </Field>
            </div>

            <Field className="gap-1.5">
              <FieldLabel
                htmlFor="departure-date"
                className="text-[13px] font-medium"
              >
                Departure Date
              </FieldLabel>
              <Input
                id="departure-date"
                name="departureDate"
                type="date"
                value={values.departureDate}
                onChange={handleTextChange("departureDate")}
                aria-invalid={!!errors.departureDate}
                aria-describedby={
                  errors.departureDate ? "departure-date-error" : undefined
                }
                className={inputClassName}
              />
              <FieldError
                id="departure-date-error"
                errors={
                  errors.departureDate
                    ? [{ message: errors.departureDate }]
                    : []
                }
              />
            </Field>

            <Field className="gap-1.5">
              <FieldLabel
                htmlFor="image-url"
                className="text-[13px] font-medium"
              >
                Image URL
              </FieldLabel>
              <Input
                id="image-url"
                name="imageUrl"
                type="url"
                placeholder="https://example.com/image.jpg"
                value={values.imageUrl}
                onChange={handleTextChange("imageUrl")}
                aria-invalid={!!errors.imageUrl}
                aria-describedby={
                  errors.imageUrl ? "image-url-error" : undefined
                }
                className={inputClassName}
              />
              <FieldError
                id="image-url-error"
                errors={errors.imageUrl ? [{ message: errors.imageUrl }] : []}
              />
            </Field>

            <Field className="gap-1.5">
              <FieldLabel
                htmlFor="description"
                className="text-[13px] font-medium"
              >
                Description
              </FieldLabel>
              <Textarea
                id="description"
                name="description"
                placeholder="Describe the travel experience..."
                rows={4}
                value={values.description}
                onChange={handleTextChange("description")}
                aria-invalid={!!errors.description}
                aria-describedby={
                  errors.description ? "description-error" : undefined
                }
                className="min-h-24 rounded-md border-transparent bg-muted/60 px-3 text-sm placeholder:text-muted-foreground/70 focus-visible:border-ring focus-visible:bg-background"
              />
              <FieldError
                id="description-error"
                errors={
                  errors.description ? [{ message: errors.description }] : []
                }
              />
            </Field>

            <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={handleCancel}
                className="rounded-md border-red-300 bg-background px-4 text-red-500 hover:bg-red-50 hover:text-red-600"
              >
                <X data-icon="inline-start" />
                Cancel
              </Button>
              <Button
                type="submit"
                className="rounded-md bg-[#0098b8] px-4 text-white hover:bg-[#00829d]"
              >
                <Plus data-icon="inline-start" />
                Add Travel Package
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </section>
  );
}
