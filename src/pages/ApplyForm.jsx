// ApplyForm.jsx
import {
  Box,
  Typography,
  Container,
  Grid,
  Button,
  CircularProgress,
} from "@mui/material";
import { useNavigate, useOutletContext, useParams } from "react-router-dom";
import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { fetchAdditionalFields, submitApplication } from "../api/Api";
import Loader from "../components/Loader";

import ResumeUpload from "../components/ResumeUpload";
import FormField from "../components/FormField";
import AdditionalInfo from "../components/AdditionalInfo";
import ToastMessage from "../components/ToastMessage";
import QuestionField from "../components/QuestionField";

const ApplyForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { jobs } = useOutletContext();
  const job = jobs?.find((j) => j.id === Number(id));

  const { data: fields = { additional_fields: [] }, isLoading } = useQuery({
    queryKey: ["fields", Number(id)],
    queryFn: () => fetchAdditionalFields(Number(id)),
    enabled: !!id,
  });

  const initialFormData = {
    firstName: "",
    lastName: "",
    email: "",
    resumeFile: null,
    phone: "",
    currentCompany: "",
    additional_fields: [],
    vacancyId: job?.id || "",
    questions: [],
  };

  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});
  const [open, setOpen] = useState(false);
  const [severity, setSeverity] = useState("");
  const [toastMessage, setToastMessage] = useState("");
  const [answers, setAnswers] = useState({});

  // Map for field rendering
  const fieldMap = {
    Linkedin: {
      key: "linkedin_url",
      label: "LinkedIn URL",
      placeholder: "https://linkedin.com/in/your-profile",
    },
    Other: {
      key: "other_website",
      label: "Other Website",
      placeholder: "https://your-website.com",
    },
    Github: {
      key: "github_url",
      label: "GitHub URL",
      placeholder: "https://github.com/your-profile",
    },
    Company: {
      key: "currentCompany",
      label: "Current Company",
      placeholder: "---",
    },
    "Additional Information": {
      key: "additionalInformation",
      label: "Additional Information",
      placeholder: "----",
    },
    Location: {
      key: "current_location",
      label: "Current Location",
      placeholder: "------------",
    },
    Portfolio: {
      key: "portfolio_url",
      label: "Portfolio URL",
      placeholder: "https://your-portfolio.com",
    },
    "First Name": {
      key: "firstName",
      label: "First Name",
      placeholder: "------------",
    },
    "Last Name": {
      key: "lastName",
      label: "Last Name",
      placeholder: "------------",
    },
    Email: {
      key: "email",
      label: "Email",
      placeholder: "------------",
      type: "email",
    },
    Phone: { key: "phone", label: "Phone", placeholder: "------------" },
  };

  const linkFields = fields.additional_fields.filter((f) =>
    ["Linkedin", "Other", "Portfolio", "Github"].includes(f.name)
  );
  const otherFields = fields.additional_fields.filter(
    (f) =>
      ![
        "Linkedin",
        "Other",
        "Portfolio",
        "Github",
        "Additional Information",
      ].includes(f.name)
  );
  const additionalInfoField = fields.additional_fields.find(
    (f) => f.name === "Additional Information"
  );

  // --- Validation functions ---
  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validateUrl = (url) => !url || /^https?:\/\/.+$/.test(url);
  const validateLinkedIn = (url) =>
    !url ||
    /^https?:\/\/(www\.)?linkedin\.com\/in\/[a-zA-Z0-9-]+\/?$/.test(url);
  const validatePhone = (phone) =>
    !phone || /^[\+]?[1-9][\d]{0,15}$/.test(phone.replace(/[\s\-\(\)]/g, ""));
  const validateFile = (file) =>
    file &&
    [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ].includes(file.type) &&
    file.size <= 5 * 1024 * 1024;

  const handleInputChange = (field) => (event) => {
    setFormData((prev) => ({ ...prev, [field]: event.target.value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    setFormData((prev) => ({ ...prev, resumeFile: file }));
    setErrors((prev) => ({ ...prev, resumeFile: "" }));
  };

  const handleAnswerChange = (key, value) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.firstName.trim())
      newErrors.firstName = "First name is required";
    if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!validateEmail(formData.email))
      newErrors.email = "Invalid email address";
    if (!formData.resumeFile) newErrors.resumeFile = "Resume file is required";
    else if (!validateFile(formData.resumeFile))
      newErrors.resumeFile = "Upload a valid PDF/Word document (max 5MB)";
    if (formData.phone && !validatePhone(formData.phone))
      newErrors.phone = "Invalid phone number";

    fields.additional_fields.forEach((field) => {
      const fieldKey =
        fieldMap[field.name]?.key ||
        field.name.toLowerCase().replace(/\s/g, "");
      if (field.required && !formData[fieldKey]?.trim()) {
        newErrors[fieldKey] = `${
          fieldMap[field.name]?.label || field.name
        } is required`;
      } else if (
        field.name === "Linkedin" &&
        formData.linkedin_url &&
        !validateLinkedIn(formData.linkedin_url)
      ) {
        newErrors.linkedin_url = "Invalid LinkedIn URL";
      } else if (
        ["Other", "Portfolio", "Github"].includes(field.name) &&
        formData[fieldKey] &&
        !validateUrl(formData[fieldKey])
      ) {
        newErrors[fieldKey] = `Invalid ${field.name} URL`;
      }
    });

    setErrors(newErrors);
    return { isValid: Object.keys(newErrors).length === 0, newErrors };
  };

  const mutation = useMutation({
    mutationFn: submitApplication,
    onSuccess: (data) => {
      setOpen(true);
      setSeverity("success");
      setToastMessage(data?.message || "Application submitted successfully!");
      setTimeout(() => navigate("/"), 5000);
    },
    onError: (error) => {
      setOpen(true);
      setSeverity("error");
      setToastMessage(error.detail || "Something went wrong");
    },
  });

  const handleSubmit = (event) => {
    event.preventDefault();
      const { isValid, newErrors } = validateForm();
    if (isValid) {
      const payload = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        resumeFile: formData.resumeFile,
        phone: formData.phone,
        vacancyId: Number(formData.vacancyId),
        currentCompany: formData.currentCompany,
        additional_fields: [],
        questions:
          fields.questions?.map((q) => ({
            title: q.title,
            answer_type: q.answer_type,
            answer: answers[q.title] || null,
          })) || [],
      };

      fields.additional_fields.forEach((field) => {
        const fieldKey =
          fieldMap[field.name]?.key ||
          field.name.toLowerCase().replace(/\s/g, "");
        if (formData[fieldKey]) {
          payload.additional_fields.push({
            name: fieldKey,
            value: formData[fieldKey],
          });
        }
      });
      mutation.mutate(payload);
    } else {
      const firstErrorMessage = Object.values(newErrors)[0]; 
      setSeverity("error");
      setToastMessage(
        firstErrorMessage || "Please fix the highlighted errors."
      );
      setOpen(true);
    }
  };
  const handleClose = (_, reason) => {
    if (reason !== "clickaway") setOpen(false);
  };

  return (
    <Container maxWidth="xl">
      {(mutation.isPending || isLoading) && (
        <Loader respLoading={mutation.isPending || isLoading} />
      )}
      <ToastMessage
        open={open}
        severity={severity}
        message={toastMessage}
        onClose={handleClose}
      />

      <Box>
        <Typography variant="h4" fontWeight="bold" mb={2}>
          {job?.title || "Job Application"}
        </Typography>
        <Typography color="text.secondary">
          {job?.employment_type} / {job?.job_type}
        </Typography>
      </Box>

      <Box
        component="form"
        onSubmit={handleSubmit}
        noValidate
        my={2}
        p={3}
        sx={{ backgroundColor: "#F9FAFB", borderRadius: "10px" }}
      >
        <Grid container spacing={2}>
          {/* Resume Upload */}
          <Grid size={{ xs: 12, md: 3 }} alignSelf="center">
            <Typography
              display="flex"
              marginRight={5}
              variant="subtitle1"
              component="label"
              htmlFor="resume"
            >
              Resume/CV <span style={{ color: "red" }}>*</span>
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 3 }}>
            <ResumeUpload
              file={formData.resumeFile}
              error={errors.resumeFile}
              onChange={handleFileChange}
            />
          </Grid>
          <Grid item size={12}>
            {["First Name", "Last Name", "Email", "Phone", "Company"].map(
              (name) => (
                <FormField
                  key={name}
                  field={fieldMap[name]}
                  value={formData[fieldMap[name].key]}
                  error={errors[fieldMap[name].key]}
                  onChange={handleInputChange(fieldMap[name].key)}
                  required={["First Name", "Last Name", "Email"].includes(name)}
                  placeholder={fieldMap[name].placeholder}
                />
              )
            )}
          </Grid>
          {/* Required Fields */}

          {/* Other Dynamic Fields */}
          {otherFields?.map((f) => (
            <FormField
              key={f.name}
              field={
                fieldMap[f.name] || { key: f.name.toLowerCase(), label: f.name }
              }
              value={formData[fieldMap[f.name]?.key]}
              error={errors[fieldMap[f.name]?.key]}
              onChange={handleInputChange(fieldMap[f.name]?.key)}
              required={f.required}
            />
          ))}
          {/* Links Section */}
          {linkFields.length > 0 && (
            <Grid item size={12} my={2}>
              <Typography component="h1" variant="h6" fontWeight="bold">
                Links
              </Typography>
            </Grid>
          )}
          <Grid item size={12}>
            {linkFields?.map((f) => (
              <FormField
                key={f.name}
                field={fieldMap[f.name]}
                value={formData[fieldMap[f.name].key]}
                error={errors[fieldMap[f.name].key]}
                onChange={handleInputChange(fieldMap[f.name].key)}
                required={f.required}
              />
            ))}
          </Grid>
          {fields?.questions && fields?.questions.length > 0 && (
            <>
              <Grid item size={12} my={2}>
                <Typography component="h1" variant="h6" fontWeight="bold">
                  Additional Questions
                </Typography>
              </Grid>
              {fields?.questions?.map((q, index) => (
                <QuestionField
                  key={index}
                  question={q}
                  value={answers[q.title]}
                  onChange={handleAnswerChange}
                />
              ))}
            </>
          )}
          <Grid item size={12}>
            {/* Additional Information */}
            {additionalInfoField && (
              <AdditionalInfo
                value={formData.additionalInformation}
                error={errors.additionalInformation}
                onChange={handleInputChange("additionalInformation")}
                required={additionalInfoField.required}
                placeholder={fieldMap["Additional Information"].placeholder}
              />
            )}
          </Grid>

          <Grid size={{ xs: 12 }} textAlign="center">
            <Button
              type="submit"
              variant="contained"
              color="primary"
              size="large"
              disabled={mutation.isLoading}
              sx={{
                width: { xs: "100%", md: "250px" },
                mt: 2,
                py: 1.5,
                fontSize: "1.1rem",
                backgroundColor: "#1B44C8 !important",
              }}
            >
              {mutation.isLoading ? (
                <>
                  <CircularProgress size={20} sx={{ mr: 1 }} />
                  Submitting...
                </>
              ) : (
                "Submit Application"
              )}
            </Button>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
};

export default ApplyForm;
