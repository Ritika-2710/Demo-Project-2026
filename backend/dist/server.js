"use strict";
require("dotenv").config();
const appData = require("./app");
const PORT = 4000;
appData.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`);
});
