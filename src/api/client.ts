import createClient from "openapi-fetch";
import {paths} from "./schema";

const baseUrl = "https://actual-vpn.dzencode.net/";

export const client = createClient<paths>({ baseUrl });
