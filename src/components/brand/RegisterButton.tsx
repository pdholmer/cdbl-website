import ExternalMark from "./ExternalMark";
import { SPORTSCONNECT_PORTAL_URL } from "@/config/season2027";

interface RegisterButtonProps {
  className?: string;
  label?: string;
  /** "arrow" ends the label with an arrow instead of the external-link mark. */
  mark?: "external" | "arrow";
}

/** The one way out to SportsConnect: new tab, and it says so to screen readers. */
const RegisterButton = ({ className = "", label = "Register on SportsConnect", mark = "external" }: RegisterButtonProps) => (
  <a href={SPORTSCONNECT_PORTAL_URL} target="_blank" rel="noopener noreferrer" className={`btn-primary ${className}`} data-testid="register-button">
    {label}{" "}
    {mark === "arrow" ? (
      <>
        <span aria-hidden="true">→</span>
        <span className="sr-only"> on SportsConnect (opens in a new tab)</span>
      </>
    ) : (
      <ExternalMark />
    )}
  </a>
);

export default RegisterButton;
