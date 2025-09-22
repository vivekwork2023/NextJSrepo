// This will apply to the files present in this file and it's nested files

// Actually this layout file is a nested file from the main layout file.

// There can one or more pages that can be wrapped around the single layout



// This should be the basic format if this file is created or else it will not work. This file will default call the page.js and will be called from {childeren}
export default function RootLayout( {children } ){
    return (
        <>
        {children}
        </>
    );
}