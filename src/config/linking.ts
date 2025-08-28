export const linking = {
    prefixes: ["khamobile://"],
    config: {
        screens: {
            // Root stack
            MainTabs: {
                screens: {
                    Home: {
                        screens: {
                            EditTodo: {
                                path: "todo/:todoId",
                                parse: {
                                    todoId: (todoId: string) => todoId,
                                },
                            },
                        },
                    },
                },
            },
        },
    },
};
