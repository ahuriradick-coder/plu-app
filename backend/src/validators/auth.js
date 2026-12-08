import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(2, "Name is required"),
  phone: z.string().optional().nullable(),
  email: z.string().email("Invalid email address").optional().or(z.literal("")),
  pathway: z.enum(["UGANDA", "DIASPORA"]),
  country: z.string().optional().nullable(),
  regionState: z.string().optional().nullable(),
  postalCode: z.string().optional().nullable(),
  streetAddress: z.string().optional().nullable(),
  originDistrict: z.string().optional().nullable(),
  emergencyName: z.string().optional().nullable(),
  emergencyPhone: z.string().optional().nullable(),
  regionState: z.string().optional().nullable(),
  postalCode: z.string().optional().nullable(),
  streetAddress: z.string().optional().nullable(),
  originDistrict: z.string().optional().nullable(),
  emergencyName: z.string().optional().nullable(),
  emergencyPhone: z.string().optional().nullable(),
  location: z.string().optional().nullable(),
  region: z.string().optional().nullable(),
  county: z.string().optional().nullable(),
  subCounty: z.string().optional().nullable(),
  parish: z.string().optional().nullable(),
  village: z.string().optional().nullable(),
  identityNumber: z.string().optional().nullable(),
  age: z.coerce.number().min(16, "You must be at least 16").max(120, "Invalid age"),
  sex: z.enum(["MALE", "FEMALE"], { message: "Gender is required" }),
  pin: z.string().regex(/^\d{6}$/, "PIN must be exactly 6 digits"),
  assistedBy: z.string().optional(),
  consent: z.union([z.boolean(), z.string()]).refine(
    (v) => v === true || v === "true",
    { message: "You must agree to the Privacy Policy" }
  ),
});

export const loginSchema = z.object({
  identifier: z.string().min(3, "Phone, email, or PC number required"),
  pin: z.string().regex(/^\d{6}$/, "PIN must be 6 digits"),
  rememberMe: z.boolean().optional().default(false),
});
