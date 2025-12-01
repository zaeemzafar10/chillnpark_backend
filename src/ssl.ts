import fs from "fs";
import dotenv from 'dotenv';

// Load environment variables based on NODE_ENV
const env = process.env.NODE_ENV || "development";
dotenv.config({ path: `.env.${env}` });

const { NODE_ENV } = process.env


console.log("33333" , NODE_ENV);


var credentials = {};



if (NODE_ENV === "customdev") {
    let key = fs.readFileSync("/etc/apache2/ssl/onlinetestingserver.key", "utf8");
    let cert = fs.readFileSync("/etc/apache2/ssl/onlinetestingserver.crt", "utf8");
    let ca = fs.readFileSync("/etc/apache2/ssl/onlinetestingserver.ca");
    credentials = { key, cert, ca };
} else if (NODE_ENV === "live") {
    let combinedFile = fs.readFileSync("/var/cpanel/ssl/apache_tls/cuginiwoodworking.info/combined", "utf8")
    let [key, cert, ca] = combinedFile.split(/\n(?=-----BEGIN)/);
    credentials = { key, cert, ca };
}

export = credentials;