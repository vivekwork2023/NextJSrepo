import Link from "next/link";

export default function MealPage() {
    return (
        <>
        <h1 style={{ color: 'white', textAlign: 'center' }}>
            Meal Page
        </h1>

        <Link href="../meals/share"> Share page link </Link>

        </>
    );
}