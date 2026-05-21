import React, { useState, useEffect } from "react";
import { Box, Button, SwipeableDrawer } from "@mui/material";

import { Bars3Icon, DocumentTextIcon, GlobeAltIcon, HomeIcon, TicketIcon, UserGroupIcon } from "@heroicons/react/24/outline";
import SideBarContent from "./SideBarContent";

const CustomSwipeableDrawer = () => {
	const [state, setState] = useState({
		right: false,
	});

	const toggleDrawer = (anchor, open) => () => {
		setState({ ...state, [anchor]: open });
	};
	return ["right"].map((anchor) => (
		<div key={anchor}>
			<button onClick={toggleDrawer(anchor, true)} className="flex flex-row justify-center ">
				<Bars3Icon className="w-6 h-7 pr-1 text-neutral-900"></Bars3Icon>
			</button>
			<SwipeableDrawer anchor={anchor} open={state[anchor]} onClose={toggleDrawer(anchor, false)} onOpen={toggleDrawer(anchor, true)}>
				<Box sx={{ width: 290 }} role="presentation" onClick={toggleDrawer(anchor, false)} onKeyDown={toggleDrawer(anchor, false)}>
					<div className="mt-10 mx-3 space-y-4">
						<SideBarContent isSmallScreen={true} />
					</div>
				</Box>
			</SwipeableDrawer>
		</div>
	));
};

export default CustomSwipeableDrawer;
