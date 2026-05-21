import React, { useState } from "react";
import PropTypes from "prop-types";
import { styled } from "@mui/material/styles";
import Rating from "@mui/material/Rating";
import SentimentVeryDissatisfiedIcon from "@mui/icons-material/SentimentVeryDissatisfied";
import SentimentDissatisfiedIcon from "@mui/icons-material/SentimentDissatisfied";
import SentimentSatisfiedIcon from "@mui/icons-material/SentimentSatisfied";
import SentimentSatisfiedAltIcon from "@mui/icons-material/SentimentSatisfiedAltOutlined";
import SentimentVerySatisfiedIcon from "@mui/icons-material/SentimentVerySatisfied";

export const StyledRating = styled(Rating)(({ theme }) => ({
	"& .MuiRating-iconEmpty .MuiSvgIcon-root": {
		color: theme.palette.action.disabled,
		
	},
}));

export const customIcons = {
	1: {
		icon: (
			<SentimentVeryDissatisfiedIcon
				color="error"
				sx={{
					fontSize: "60px",
				}}
			/>
		),
		label: "Very Dissatisfied",
	},
	2: {
		icon: (
			<SentimentDissatisfiedIcon
				color="error"
				sx={{
					fontSize: "60px",
				}}
			/>
		),
		label: "Dissatisfied",
	},
	3: {
		icon: (
			<SentimentSatisfiedIcon
				color="warning"
				sx={{
					fontSize: "60px",
				}}
			/>
		),
		label: "Neutral",
	},
	4: {
		icon: (
			<SentimentSatisfiedAltIcon
				color="success"
				sx={{
					fontSize: "60px",
				}}
			/>
		),
		label: "Satisfied",
	},
	5 : {
		icon: (
			<SentimentVerySatisfiedIcon
				color="success"
				sx={{
					fontSize: "60px",
				}}
			/>
		),
		label: "Very Satisfied",
	},
};

export function IconContainer(props) {
	const { value, ...other } = props;
	return (
		<span {...other}>
			{customIcons[value].icon}
		</span>
	);
}

IconContainer.propTypes = {
	value: PropTypes.number.isRequired,
  };
