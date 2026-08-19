import { Route, Switch } from "wouter";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { NotFound } from "@/components/NotFound";
import { Home } from "@/pages/Home";
import { Cv } from "@/pages/Cv";

export function App() {
  return (
    <ErrorBoundary>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/cv" component={Cv} />
        <Route component={NotFound} />
      </Switch>
    </ErrorBoundary>
  );
}
