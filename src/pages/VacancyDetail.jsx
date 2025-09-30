import { Link, useOutletContext, useParams } from "react-router-dom";
import { Box, Typography, Chip, Stack, Container, Button, Grid } from "@mui/material";
import ReactMarkdown from "react-markdown";

export default function VacancyDetail() {
  const { id } = useParams();
  const { jobs } = useOutletContext();
  const job = jobs?.find((j) => j.id === Number(id));

  if (!job) return <Typography>Vacancy not found</Typography>;

  return (
    <Container maxWidth="xl">
      <Box p={4}>
        <Box display="flex" justifyContent="space-between">
          <Box>
            <Typography variant="h4" fontWeight="bold" mb={2}>
              {job.title}
            </Typography>
            <Typography color="text.secondary">
              {job.employment_type} / {job.job_type}
            </Typography>
          </Box>
          <Button
            variant="contained"
            size="medium"
            component={Link}
            to={`/vacancy/${job.id}/form`}
            sx={{
              display: "inline-flex",
              alignSelf: "center",
              minWidth: "220px",
              borderRadius: "7px",
              backgroundColor: "#1B44C8 !important"
            }}
          >
            Apply
          </Button>
        </Box>
        <Box
          my={2}
          p={2}
          sx={{
            backgroundColor: "#F9FAFB",
            borderRadius: "10px",
            fontFamily: "Helvetica"
          }}
        >
          <ReactMarkdown>{job.description}</ReactMarkdown>
          {/* <Typography variant="body1" mb={2}>
            {job.description}
          </Typography> */}

          <Typography variant="h6" mb={1} fontWeight="bold">
            Required Skills
          </Typography>
          <Stack direction="row" flexWrap="wrap" gap={1} mb={3}>
            {job.skills.map((skill) => (
              <Chip key={skill} label={skill} variant="outlined" />
            ))}
          </Stack>
          <Grid size={{ xs: 12 }} textAlign="center">
            <Button
              variant="contained"
              size="medium"
              component={Link}
              to={`/vacancy/${job.id}/form`}
              sx={{
                display: "inline-flex",
                alignSelf: "center",
                justifySelf: "center",
                backgroundColor: "#1B44C8 !important",
                minWidth: "220px",
                borderRadius: "7px",
                margin: "auto"
              }}
            >
              Apply
            </Button>
          </Grid>
        </Box>
      </Box>
    </Container>
  );
}
