import { Link } from "react-router-dom"
import Container from "@/components/shared/Container"

export default function NotFound() {
  return (
    <Container className="grid min-h-[80vh] place-items-center pt-32 text-center">
      <div>
        <p className="eyebrow">Error 404</p>
        <h1 className="display-xl mt-4">
          This cup is <em className="text-mawa">empty.</em>
        </h1>
        <p className="mx-auto mt-6 max-w-md text-muted-foreground">
          The page you're looking for doesn't exist. Let's get you back to something warm.
        </p>
        <Link to="/" className="btn btn-primary btn-lg mt-8">
          Back home
        </Link>
      </div>
    </Container>
  )
}