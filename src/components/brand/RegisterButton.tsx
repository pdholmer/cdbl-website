import ExternalMark from "./ExternalMark";
import { SPORTSCONNECT_PORTAL_URL } from "@/config/season2027";

/** The one way out to SportsConnect: new tab, says where it goes, carries the external mark. */
const RegisterButton = ({ className = "", label = "Register on SportsConnect" }: { className?: string; label?: string }) => (
  <a href={SPORTSCONNECT_PORTAL_URL} target="_blank" rel="noopener noreferrer" className={`btn-primary ${className}`} data-testid="register-button">
    {label} <ExternalMark />
  </a>
);

export default RegisterButton;
