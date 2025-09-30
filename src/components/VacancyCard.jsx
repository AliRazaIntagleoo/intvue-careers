import {
  Box,
  Card,
  CardContent,
  Typography,
  Chip,
  Button,
  Stack,
} from "@mui/material";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import typography from "../theme/typography";
import { Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";

export default function VacancyCard({ job }) {
  return (
    <Card
      sx={{
        height: 420,
        borderRadius: 3,
        boxShadow: "0 5px 12px 0 #00000030",
        fontFamily: typography.fontFamily,
        flex: 1,
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Title + Job Type */}
      <CardContent
        sx={{ display: "flex", flexDirection: "column", flexGrow: 1 }}
      >
        <Typography variant="h6" fontWeight="bold">
          {job.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" mb={1}>
           {job.employment_type} / {job.job_type}
        </Typography>

        {/* Description */}
        <Typography
          variant="body2"
          color="text.primary"
          sx={{
            flexGrow: 1,
            overflow: "hidden",
            textOverflow: "ellipsis",
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
          }}
        >
           <ReactMarkdown>{job?.description.slice(0, 50) + "..."}</ReactMarkdown>
         
          {/* {job?.description} */}
          <Typography
            color="text.secondary"
            sx={{ cursor: "pointer", fontWeight: 500, fontSize: "13px" }}
            component={Link}
            to={`/vacancy/${job.id}`}
          >
            See More
          </Typography>
        </Typography>

        {/* Required Skills */}
        <Box>
          <Typography variant="subtitle2" fontWeight="bold" mb={1}>
            Required Skills
          </Typography>
          <Stack
            direction="row"
            flexWrap="wrap"
            gap={1}
            sx={{ maxHeight: 60, overflow: "hidden" }}
          >
            {job?.skills?.map((skill) => (
              <Chip
                key={skill}
                label={skill}
                variant="outlined"
                size="small"
                sx={{ borderRadius: "12px", color: "text.secondary" }}
              />
            ))}
          </Stack>
        </Box>

        {/* Deadline + Applicants */}
        <Box
          mt={3}
          mb={2}
          display="flex"
          justifyContent="space-between"
          alignItems="center"
        >
          <Box display="flex" alignItems="center" gap={0.5}>
            {job.deadline && <AccessTimeIcon color="error" fontSize="small" />}
            <Typography variant="body2" color="error" fontWeight="medium">
              {job.deadline && (
                <>
                  Deadline:{" "}
                  {new Date(job.deadline)
                    .toLocaleDateString("en-GB")
                    .replace(/\//g, "-")}
                </>
              )}
            </Typography>
          </Box>
          {/* <Typography
            variant="body2"
            color="primary"
            fontWeight="medium"
            sx={{ cursor: "pointer" }}
          >
           Applicants: {job.applicants}
          </Typography> */}
        </Box>

        {/* Apply Button */}
        <Button
          fullWidth
          variant="contained"
          component={Link}
          to={`/vacancy/${job.id}`}
          sx={{
            backgroundColor: "rgba(99, 102, 241, 0.1)",
            color: "primary.main",
            boxShadow: "none",
            borderRadius: 2,
            textTransform: "none",
            fontWeight: 600,
            "&:hover": {
              backgroundColor: "rgba(99, 102, 241, 0.2)",
              boxShadow: "none",
            },
          }}
        >
          Apply
        </Button>
      </CardContent>
    </Card>
  );
}
