function classifyURL(url) {

    for(const rule of RULES) {

        if(rule.regex.test(url)) {

            return {
                category: rule.category,
                reason: rule.reason
            };
        }
    }

    return {
        category: "Content Page",
        reason: "Potentially useful content"
    };
}