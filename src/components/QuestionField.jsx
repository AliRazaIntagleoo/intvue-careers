// components/QuestionField.jsx
import {
  Grid,
  Typography,
  TextField,
  FormControl,
  RadioGroup,
  FormControlLabel,
  Radio,
  Checkbox,
} from "@mui/material";

const QuestionField = ({ question, value, onChange }) => {
  const key = question.title;

  switch (question.answer_type) {
    case "text":
      return (
        <Grid item size={12} my={2}>
          <Typography variant="subtitle1" fontWeight="bold">Q. {question.title}</Typography>
          <TextField
            fullWidth
            value={value || ""}
            onChange={(e) => onChange(key, e.target.value)}
            placeholder="Enter answer"
          />
        </Grid>
      );

    case "number":
      return (
        <Grid item size={12} my={2}>
          <Typography variant="subtitle1" fontWeight="bold">Q. {question.title}</Typography>
          <TextField
            fullWidth
            type="number"
            value={value || ""}
            onChange={(e) => onChange(key, e.target.value)}
            placeholder="Enter number"
          />
        </Grid>
      );

    case "single":
      return (
        <Grid item size={12} my={2}>
          <Typography variant="subtitle1" fontWeight="bold">Q. {question.title}</Typography>
          <FormControl>
            <RadioGroup
              value={value || ""}
              onChange={(e) => onChange(key, e.target.value)}
            >
              {question?.options?.map((opt, idx) => (
                <FormControlLabel
                  key={idx}
                  value={opt}
                  control={<Radio />}
                  label={opt}
                />
              ))}
            </RadioGroup>
          </FormControl>
        </Grid>
      );

    case "multiple":
      return (
        <Grid item size={12} my={2}>
          <Typography variant="subtitle1" fontWeight="bold">Q. {question.title}</Typography>
          <FormControl>
            {question?.options?.map((opt, idx) => (
              <FormControlLabel
                key={idx}
                control={
                  <Checkbox
                    checked={Array.isArray(value) && value.includes(opt)}
                    onChange={(e) => {
                      let newValues = Array.isArray(value) ? [...value] : [];
                      if (e.target.checked) {
                        newValues.push(opt);
                      } else {
                        newValues = newValues.filter((v) => v !== opt);
                      }
                      onChange(key, newValues);
                    }}
                  />
                }
                label={opt}
              />
            ))}
          </FormControl>
        </Grid>
      );

    default:
      return null;
  }
};

export default QuestionField;
