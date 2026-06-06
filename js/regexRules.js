const RULES = [
{
    category: "Parameterized URL",
    regex: /\?.+=.+/,
    reason: "Contains query parameters"
},

{
    category: "Pagination",
    regex: /page=\d+/,
    reason: "Pagination page"
},

{
    category: "Login Page",
    regex: /login|signin|auth/i,
    reason: "Authentication page"
},

{
    category: "Tag Page",
    regex: /\/tag\//i,
    reason: "Tag archive page"
},

{
    category: "Product Page",
    regex: /\/product\//i,
    reason: "Product content"
}
];