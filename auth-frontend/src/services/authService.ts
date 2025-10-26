// src/services/authService.ts

import axios from "axios";

const KEYCLOAK_URL = process.env.NEXT_PUBLIC_KEYCLOAK_URL;
const REALM = process.env.NEXT_PUBLIC_KEYCLOAK_REALM;
const CLIENT_ID = process.env.NEXT_PUBLIC_KEYCLOAK_CLIENT_ID;
const CLIENT_SECRET = process.env.NEXT_PUBLIC_CLIENT_SECRET;
const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;


export const authService = {
    login: async (username: string, password: string) => {

        if (!CLIENT_ID || !CLIENT_SECRET) {
            throw new Error("Keycloak configuration is missing");
        }

        const url = `${KEYCLOAK_URL}/realms/${REALM}/protocol/openid-connect/token`;

        const params = new URLSearchParams();
            params.append("client_id", CLIENT_ID);
            params.append("client_secret", CLIENT_SECRET);
            params.append("grant_type", "password");
            params.append("username", username);
            params.append("password", password);

        

        return axios.post(url, params)
            .then(response => response.data.access_token);
    },
};      