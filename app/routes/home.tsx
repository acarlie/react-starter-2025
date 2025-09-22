import { PokemonProvider } from "../components/pokemon/pokemon-provider";
import { PokemonForm, PokemonFormHook } from "../components/pokemon/pokemon-form";
import { PokemonList } from "../components/pokemon/pokemon-list";
import { Card } from "../components/card/card";
import { CounterProvider, CounterButtons, Count } from "../components/counter";

// export function meta({}: Route.MetaArgs) {
export function meta() {
    return [
        { title: "New React Router App" },
        { name: "description", content: "Welcome to React Router!" },
    ];
}

export default function Home() {
    return (
        <main>
            <h1>Testing</h1>
            {/* Contrived Reducer/Provider Example */}
            <CounterProvider>
                <Card title="Counter Provider/Reducer">
                    <Count />
                    <CounterButtons />
                </Card>
            </CounterProvider>

            <PokemonProvider>
                <Card title="Pokemon">
                    <div>Regular Form</div>
                    <PokemonForm />
                    <div>React Hook Form</div>
                    <PokemonFormHook />
                    <PokemonList />
                </Card>
            </PokemonProvider>
        </main>
    );
}
