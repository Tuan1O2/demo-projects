import { Button } from "@mui/material";
import PropTypes from "prop-types";

/** @param {Pick<import("@mui/material").ButtonProps, "startIcon" | "endIcon" | "type" | "onClick" | "children">} props */
export default function GeneralButton({ startIcon, endIcon, type, onClick, children }) {
    return (
        <Button
            variant="outlined"
            startIcon={startIcon}
            endIcon={endIcon}
            sx={{
                width: 'fit-content',
                padding: '0.5rem 2rem',
                textTransform: 'none',
                color: 'cyan',
                borderColor: 'cyan',
                borderRadius: 2,
                '&:hover': { color: 'black', backgroundColor: 'cyan' }
            }}
            type={type}
            onClick={onClick}
        >
            {children}
        </Button>
    )
}

GeneralButton.propTypes = {
    startIcon: PropTypes.node,
    endIcon: PropTypes.node,
    type: PropTypes.oneOf(["button", "submit", "reset"]),
    onClick: PropTypes.func,
    children: PropTypes.node,
};
