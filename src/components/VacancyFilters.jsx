import { Box, FormControl, InputLabel, Select, MenuItem } from "@mui/material";

const VacancyFilters = ({ filters, setFilters }) => {
  const handleChange = (field) => (event) => {
    setFilters((prev) => ({
      ...prev,
      [field]: event.target.value
    }));
  };
  return (
    <Box display="flex" gap={2} width="100%">
      {/* Location Type */}
      <FormControl size="small" sx={{ flex: 1 }}>
        <Select
          value={filters.locationType}
          displayEmpty
          onChange={handleChange("locationType")}
          renderValue={(selected) => {
            if (selected === "") {
              return "Location Type";
            }
            return selected.charAt(0).toUpperCase() + selected.slice(1);
          }}
          sx={{
            "& .MuiSelect-select": {
              color:
                filters.locationType === "" ? "rgba(0, 0, 0, 0.6)" : "inherit" // Placeholder styling
            }
          }}
        >
          <MenuItem value="">All</MenuItem>
          <MenuItem value="Onsite">On-site</MenuItem>
          <MenuItem value="Remote">Remote</MenuItem>
          <MenuItem value="Hybrid">Hybrid</MenuItem>
        </Select>
      </FormControl>

      {/* Location */}
      <FormControl size="small" sx={{ flex: 1 }}>
        <Select
          value={filters.location}
          displayEmpty
          onChange={handleChange("location")}
          renderValue={(selected) => {
            if (selected === "") {
              return "Location"; // Placeholder text
            }
            return selected.charAt(0).toUpperCase() + selected.slice(1);
          }}
          sx={{
            "& .MuiSelect-select": {
              color: filters.location === "" ? "rgba(0, 0, 0, 0.6)" : "inherit"
            }
          }}
        >
          <MenuItem value="">All</MenuItem>
          <MenuItem value="newyork">New York</MenuItem>
          <MenuItem value="london">London</MenuItem>
          <MenuItem value="lahore">Lahore</MenuItem>
        </Select>
      </FormControl>

      {/* Team */}
      <FormControl size="small" sx={{ flex: 1 }}>
        <Select
          value={filters.team}
          displayEmpty
          onChange={handleChange("team")}
          renderValue={(selected) => {
            if (selected === "") {
              return "Team"; // Placeholder text
            }
            return selected.charAt(0).toUpperCase() + selected.slice(1);
          }}
          sx={{
            "& .MuiSelect-select": {
              color: filters.team === "" ? "rgba(0, 0, 0, 0.6)" : "inherit"
            }
          }}
        >
          <MenuItem value="">All</MenuItem>
          <MenuItem value="Design">Design</MenuItem>
          <MenuItem value="Engineering">Engineering</MenuItem>
          <MenuItem value="Marketing">Marketing</MenuItem>
        </Select>
      </FormControl>

      {/* Work Type */}
      <FormControl size="small" sx={{ flex: 1 }}>
        <Select
          value={filters.workType}
          displayEmpty
          onChange={handleChange("workType")}
          renderValue={(selected) => {
            if (selected === "") {
              return "Work Type"; // Placeholder text
            }
            return selected.charAt(0).toUpperCase() + selected.slice(1);
          }}
          sx={{
            "& .MuiSelect-select": {
              color: filters.workType === "" ? "rgba(0, 0, 0, 0.6)" : "inherit"
            }
          }}
        >
          <MenuItem value="">All</MenuItem>
          <MenuItem value="Full Time">Full-time</MenuItem>
          <MenuItem value="Part Time">Part-time</MenuItem>
          <MenuItem value="Internship">Internship</MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
};

export default VacancyFilters;
