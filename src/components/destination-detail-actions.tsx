"use client";

import { ArrowRight, Pencil, Trash2, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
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
import { toast } from "@/components/ui/toast";
import type { Destination } from "@/lib/destinations";

const baseCategories = [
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

const fieldIds: Record<keyof FormValues, string> = {
  destinationName: "edit-destination-name",
  country: "edit-country",
  category: "edit-category",
  price: "edit-price",
  duration: "edit-duration",
  departureDate: "edit-departure-date",
  imageUrl: "edit-image-url",
  description: "edit-description",
};

const inputClassName =
  "h-10 rounded-md border-transparent bg-muted/60 px-3 text-sm placeholder:text-muted-foreground/70 focus-visible:border-ring focus-visible:bg-background";

function valuesFrom(destination: Destination): FormValues {
  return {
    destinationName: destination.destinationName,
    country: destination.country,
    category: destination.category,
    price: String(destination.price),
    duration: destination.duration,
    departureDate: destination.departureDate.slice(0, 10),
    imageUrl: destination.imageUrl,
    description: destination.description,
  };
}

export function EditDestinationButton({
  destination,
}: {
  destination: Destination;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [values, setValues] = useState<FormValues>(() =>
    valuesFrom(destination),
  );
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categories = baseCategories.includes(destination.category)
    ? baseCategories
    : [...baseCategories, destination.category].filter(Boolean);

  const updateValue = (field: keyof FormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const handleTextChange =
    (field: keyof FormValues) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      updateValue(field, event.target.value);

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (nextOpen) {
      setValues(valuesFrom(destination));
      setErrors({});
    }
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

    const firstInvalidField = (
      Object.keys(fieldIds) as Array<keyof FormValues>
    ).find((field) => newErrors[field]);

    if (firstInvalidField) {
      document.getElementById(fieldIds[firstInvalidField])?.focus();
      return;
    }

    const updatedDestination = {
      destinationName: values.destinationName.trim(),
      country: values.country.trim(),
      category: values.category,
      price: Number(values.price),
      duration: values.duration.trim(),
      departureDate: values.departureDate,
      imageUrl: values.imageUrl.trim(),
      description: values.description.trim(),
    };

    setIsSubmitting(true);
    try {
      const res = await fetch(
        `http://localhost:5000/update-destination/${destination.id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(updatedDestination),
        },
      );

      const result: {
        matchedCount?: number;
        modifiedCount?: number;
      } | null = await res.json().catch(() => null);

      if (!res.ok) {
        toast.add({
          type: "error",
          description: `Update failed: backend responded with status ${res.status}.`,
        });
        return;
      }

      // The PATCH handler can acknowledge without matching any document.
      // Only treat the update as successful when a record actually matched.
      if (result?.matchedCount === 0) {
        toast.add({
          type: "error",
          description:
            "Backend didn't update any record (matchedCount: 0). Check the backend PATCH handler for /update-destination/:id.",
        });
        return;
      }

      toast.add({
        type: "success",
        description: `${updatedDestination.destinationName} updated successfully.`,
      });
      setOpen(false);
      router.refresh();
    } catch {
      toast.add({
        type: "error",
        description:
          "Could not connect to the backend server at http://localhost:5000.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger
        render={
          <button
            type="button"
            className="inline-flex h-8 items-center gap-1.5 border border-neutral-300 bg-white px-3 text-xs font-medium text-neutral-700 transition-colors hover:bg-neutral-50"
          >
            <Pencil aria-hidden="true" className="size-3.5" />
            Edit
          </button>
        }
      />
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Edit Destination</DialogTitle>
          <DialogDescription>
            Update the details for {destination.destinationName}.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <Field className="gap-1.5">
            <FieldLabel
              htmlFor="edit-destination-name"
              className="text-[13px] font-medium"
            >
              Destination Name
            </FieldLabel>
            <Input
              id="edit-destination-name"
              name="destinationName"
              placeholder="Bali Paradise"
              value={values.destinationName}
              onChange={handleTextChange("destinationName")}
              aria-invalid={!!errors.destinationName}
              aria-describedby={
                errors.destinationName
                  ? "edit-destination-name-error"
                  : undefined
              }
              className={inputClassName}
            />
            <FieldError
              id="edit-destination-name-error"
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
                htmlFor="edit-country"
                className="text-[13px] font-medium"
              >
                Country
              </FieldLabel>
              <Input
                id="edit-country"
                name="country"
                placeholder="Indonesia"
                value={values.country}
                onChange={handleTextChange("country")}
                aria-invalid={!!errors.country}
                aria-describedby={
                  errors.country ? "edit-country-error" : undefined
                }
                className={inputClassName}
              />
              <FieldError
                id="edit-country-error"
                errors={errors.country ? [{ message: errors.country }] : []}
              />
            </Field>

            <Field className="gap-1.5">
              <FieldLabel
                htmlFor="edit-category"
                className="text-[13px] font-medium"
              >
                Category
              </FieldLabel>
              <Select
                name="category"
                value={values.category || undefined}
                onValueChange={(value) =>
                  value && updateValue("category", value)
                }
              >
                <SelectTrigger
                  id="edit-category"
                  aria-invalid={!!errors.category}
                  aria-describedby={
                    errors.category ? "edit-category-error" : undefined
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
                id="edit-category-error"
                errors={errors.category ? [{ message: errors.category }] : []}
              />
            </Field>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field className="gap-1.5">
              <FieldLabel
                htmlFor="edit-price"
                className="text-[13px] font-medium"
              >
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
                  id="edit-price"
                  name="price"
                  type="number"
                  min="0"
                  step="0.01"
                  inputMode="decimal"
                  placeholder="e.g., 1299"
                  value={values.price}
                  onChange={handleTextChange("price")}
                  aria-invalid={!!errors.price}
                  aria-describedby={
                    errors.price ? "edit-price-error" : undefined
                  }
                  className="px-0 text-sm"
                />
              </InputGroup>
              <FieldError
                id="edit-price-error"
                errors={errors.price ? [{ message: errors.price }] : []}
              />
            </Field>

            <Field className="gap-1.5">
              <FieldLabel
                htmlFor="edit-duration"
                className="text-[13px] font-medium"
              >
                Duration
              </FieldLabel>
              <Input
                id="edit-duration"
                name="duration"
                placeholder="e.g., 7 Days/6 Nights"
                value={values.duration}
                onChange={handleTextChange("duration")}
                aria-invalid={!!errors.duration}
                aria-describedby={
                  errors.duration ? "edit-duration-error" : undefined
                }
                className={inputClassName}
              />
              <FieldError
                id="edit-duration-error"
                errors={errors.duration ? [{ message: errors.duration }] : []}
              />
            </Field>
          </div>

          <Field className="gap-1.5">
            <FieldLabel
              htmlFor="edit-departure-date"
              className="text-[13px] font-medium"
            >
              Departure Date
            </FieldLabel>
            <Input
              id="edit-departure-date"
              name="departureDate"
              type="date"
              value={values.departureDate}
              onChange={handleTextChange("departureDate")}
              aria-invalid={!!errors.departureDate}
              aria-describedby={
                errors.departureDate ? "edit-departure-date-error" : undefined
              }
              className={inputClassName}
            />
            <FieldError
              id="edit-departure-date-error"
              errors={
                errors.departureDate ? [{ message: errors.departureDate }] : []
              }
            />
          </Field>

          <Field className="gap-1.5">
            <FieldLabel
              htmlFor="edit-image-url"
              className="text-[13px] font-medium"
            >
              Image URL
            </FieldLabel>
            <Input
              id="edit-image-url"
              name="imageUrl"
              type="url"
              placeholder="https://example.com/image.jpg"
              value={values.imageUrl}
              onChange={handleTextChange("imageUrl")}
              aria-invalid={!!errors.imageUrl}
              aria-describedby={
                errors.imageUrl ? "edit-image-url-error" : undefined
              }
              className={inputClassName}
            />
            <FieldError
              id="edit-image-url-error"
              errors={errors.imageUrl ? [{ message: errors.imageUrl }] : []}
            />
          </Field>

          <Field className="gap-1.5">
            <FieldLabel
              htmlFor="edit-description"
              className="text-[13px] font-medium"
            >
              Description
            </FieldLabel>
            <Textarea
              id="edit-description"
              name="description"
              placeholder="Describe the travel experience..."
              rows={4}
              value={values.description}
              onChange={handleTextChange("description")}
              aria-invalid={!!errors.description}
              aria-describedby={
                errors.description ? "edit-description-error" : undefined
              }
              className="min-h-24 rounded-md border-transparent bg-muted/60 px-3 text-sm placeholder:text-muted-foreground/70 focus-visible:border-ring focus-visible:bg-background"
            />
            <FieldError
              id="edit-description-error"
              errors={
                errors.description ? [{ message: errors.description }] : []
              }
            />
          </Field>

          <DialogFooter>
            <DialogClose
              render={
                <button
                  type="button"
                  disabled={isSubmitting}
                  className="inline-flex h-10 items-center gap-1.5 rounded-md border border-red-300 bg-background px-4 text-sm font-medium text-red-500 transition-colors hover:bg-red-50 disabled:opacity-50"
                >
                  <X aria-hidden="true" className="size-4" />
                  Cancel
                </button>
              }
            />
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex h-10 items-center gap-1.5 rounded-md bg-[#0098b8] px-4 text-sm font-medium text-white transition-colors hover:bg-[#00829d] disabled:opacity-50"
            >
              <Pencil aria-hidden="true" className="size-4" />
              {isSubmitting ? "Updating..." : "Update Destination"}
            </button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export function DeleteDestinationButton({
  destination,
}: {
  destination: Destination;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      const res = await fetch(
        `http://localhost:5000/delete-destination/${destination.id}`,
        {
          method: "DELETE",
        },
      );

      const result: {
        message?: string;
        deletedCount?: number;
      } | null = await res.json().catch(() => null);

      if (!res.ok) {
        toast.add({
          type: "error",
          description:
            result?.message ??
            `Delete failed: backend responded with status ${res.status}.`,
        });
        return;
      }

      if (result?.deletedCount === 0) {
        toast.add({
          type: "error",
          description:
            "Backend didn't delete any record (deletedCount: 0). Please try again.",
        });
        return;
      }

      toast.add({
        type: "success",
        description: `${destination.destinationName} deleted successfully.`,
      });
      setOpen(false);
      router.push("/all-destination");
      router.refresh();
    } catch {
      toast.add({
        type: "error",
        description:
          "Could not connect to the backend server at http://localhost:5000.",
      });
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger
        render={
          <button
            type="button"
            className="inline-flex h-8 items-center gap-1.5 border border-red-300 bg-white px-3 text-xs font-medium text-red-500 transition-colors hover:bg-red-50"
          >
            <Trash2 aria-hidden="true" className="size-3.5" />
            Delete
          </button>
        }
      />
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete this destination?</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to delete {destination.destinationName}? This
            action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isDeleting} className="rounded-md">
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            disabled={isDeleting}
            onClick={handleDelete}
            className="rounded-md bg-red-500 text-white hover:bg-red-600"
          >
            {isDeleting ? "Deleting..." : "Delete"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export function BookNowButton({
  destinationName,
}: {
  destinationName: string;
}) {
  return (
    <button
      type="button"
      onClick={() =>
        toast.add({
          type: "success",
          description: `Booking started for ${destinationName}. We'll confirm your trip soon.`,
        })
      }
      className="flex h-11 w-full items-center justify-center gap-2 bg-[#0098b8] text-sm font-semibold text-white transition-colors hover:bg-[#00829d]"
    >
      Book Now
      <ArrowRight aria-hidden="true" className="size-4" />
    </button>
  );
}
