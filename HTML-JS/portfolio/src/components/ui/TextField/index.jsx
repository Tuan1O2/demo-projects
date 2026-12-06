import { TextFieldElement } from "react-hook-form-mui";
import PropTypes from "prop-types";

/** @param {Pick<import("react-hook-form-mui").TextFieldElementProps, "name" | "label" | "type" | "sx" | "onChange" | "control">} props */
export default function TextField({ name, label, type, sx, onChange, control }) {
  return (
    <TextFieldElement
      name={name}
      label={label}
      type={type}
      sx={sx}
      onChange={onChange}
      control={control}
      variant="filled"
      size="small"
      className="rounded-lg"
      fullWidth
    />
  )
}

TextField.propTypes = {
  name: PropTypes.string.isRequired,
  label: PropTypes.node,
  type: PropTypes.string,
  sx: PropTypes.oneOfType([PropTypes.object, PropTypes.func, PropTypes.array]),
  onChange: PropTypes.func,
  control: PropTypes.object,
};
