export interface JwtPayload {
  sub: string;
  email: string;
  username: string;
  role: string;
}

export interface JwtPayloadWithRefresh extends JwtPayload {
  refreshToken?: string;
}
