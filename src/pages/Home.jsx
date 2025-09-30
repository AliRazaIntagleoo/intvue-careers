import VacancyCard from "../components/VacancyCard";
import { Box, Container, Grid, Pagination, Typography } from "@mui/material";
import { useState } from "react";
import VacancyFilters from "../components/VacancyFilters";
import { useOutletContext } from "react-router-dom";

const Home = () => {
  const { jobs } = useOutletContext();
  const [page, setPage] = useState(1);
  const jobsPerPage = 6;
  const [filters, setFilters] = useState({
    locationType: "",
    location: "",
    team: "",
    workType: "",
  });
  const filteredJobs = jobs?.filter(
    (job) =>
      (filters.locationType ? job.job_type === filters.locationType : true) &&
      (filters.location ? job.location === filters.location : true) &&
      (filters.team ? job.team === filters.team : true) &&
      (filters.workType ? job.employment_type === filters.workType : true)
  );
  const startIndex = (page - 1) * jobsPerPage;
  const paginatedJobs = filteredJobs?.slice(
    startIndex,
    startIndex + jobsPerPage
  );
  const filteredJob = paginatedJobs?.filter((job) => new Date(job.deadline) >= new Date());
  console.log(filteredJob,'console.',paginatedJobs)
  return (
    <Container maxWidth="xl">
      <VacancyFilters filters={filters} setFilters={setFilters} />

      <Typography variant="h3" fontWeight="bold" my={3}>
        Open Vacancies <span>{filteredJobs?.length}</span>
      </Typography>

      <Grid container spacing={2}>
        {paginatedJobs?.map((job) => (
          <Grid size={{ xs: 12, md: 4 }} key={job.id}>
            {" "}
            <VacancyCard job={job} />{" "}
          </Grid>
        ))}
      </Grid>

      {/* Pagination */}
      {filteredJobs?.length > jobsPerPage && (
        <Box display="flex" justifyContent="center" my={4}>
          <Pagination
            count={Math.ceil(filteredJobs.length / jobsPerPage)}
            page={page}
            onChange={(_, value) => setPage(value)}
            color="primary"
          />
        </Box>
      )}
    </Container>
  );
};

export default Home;
