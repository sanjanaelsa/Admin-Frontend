// i added this file for ckeditor becuase it is in strict mode

declare module '@ckeditor/ckeditor5-build-classic' {
    const ClassicEditorBuild: any;

    export = ClassicEditorBuild;
}

// DataTables type declarations
declare global {
    interface JQuery {
        DataTable(options?: any): any;
    }
}

export {};