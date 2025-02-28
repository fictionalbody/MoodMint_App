import "@mdxeditor/editor/style.css";

import { ALLOWED_HEADING_LEVELS, TEXT_MAX_LENGTH } from "./EditorMd.constants";
import {
  BlockTypeSelect,
  BoldItalicUnderlineToggles,
  CreateLink,
  ListsToggle,
  MDXEditor,
  Separator,
  UndoRedo,
  headingsPlugin,
  linkDialogPlugin,
  linkPlugin,
  listsPlugin,
  maxLengthPlugin,
  toolbarPlugin,
} from "@mdxeditor/editor";

import { TEditorMdProps } from "./EditorMd.types";
import { useStyles } from "./EditorMd.styles";
import clsx from "clsx";
import { useEffect, useRef } from "react";

export const EditorMd: React.FC<TEditorMdProps> = ({
  className = "",
  markdown = "",
  placeholder,
  onChange,
  isEditable = true,
}) => {
  const classes = useStyles();
  const editorRef = useRef<any>(null);

  useEffect(() => {
    if (editorRef.current) {
      editorRef.current.setMarkdown(markdown);
    }
  }, [markdown]);

  useEffect(() => {
    return () => {
      if (editorRef.current) {
        editorRef.current.setMarkdown("");
      }
    };
  }, []);

  const onChangeMd = (e: any) => {
    onChange && onChange(e);
  };
  return (
    <MDXEditor
      ref={editorRef}
      contentEditableClassName={classes.frame}
      className={clsx(classes.root, className, {
        [classes.notEditable]: !isEditable,
      })}
      autoFocus={true}
      placeholder={placeholder}
      markdown={markdown}
      onChange={onChangeMd}
      plugins={[
        maxLengthPlugin(TEXT_MAX_LENGTH),
        headingsPlugin({
          allowedHeadingLevels: ALLOWED_HEADING_LEVELS,
        }),
        listsPlugin(),
        linkPlugin(),
        linkDialogPlugin(),
        toolbarPlugin({
          toolbarContents: () => (
            <>
              <UndoRedo />
              <Separator />
              <BlockTypeSelect />
              <Separator />
              <BoldItalicUnderlineToggles />
              <Separator />
              <ListsToggle />
              <Separator />
              <CreateLink />
            </>
          ),
        }),
      ]}
    />
  );
};
