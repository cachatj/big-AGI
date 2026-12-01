import * as React from 'react';

import { Box } from '@mui/joy';

import type { ContentScaling } from '~/common/app.theme';
import type { DMessageRole } from '~/common/stores/chat/chat.message';
import { useRenderDecay } from '~/common/render-decay/RenderDecayZone';

import { BLOCK_CODE_MERMAID_TITLE, BLOCK_CODE_PLANTUML_TITLE, BLOCK_CODE_SVG_TITLE, BLOCK_CODE_VND_AGI_CHARTJS, RenderCodeMemo } from './code/RenderCode';
import { BlocksContainer } from './BlocksContainers';
import { EnhancedRenderCodeMemo } from './enhanced-code/EnhancedRenderCode';
import { RenderImageURL } from './image/RenderImageURL';
import { RenderMarkdownMemo } from './markdown/RenderMarkdown';
import { isTextChatCommand, RenderPlainText } from './plaintext/RenderPlainText';
import { RenderWordsDiff, WordsDiff } from './wordsdiff/RenderWordsDiff';
import { ToggleExpansionButton } from './ToggleExpansionButton';
import { heuristicIsBlockPureHTML, RenderDangerousHtml } from './danger-html/RenderDangerousHtml';
import { removeCodeBlockFromText } from './blocks.textparser';
import { useAutoBlocksMemoSemiStable, useHeightCollapser } from './blocks.hooks';
import { useScaledCodeSx, useScaledImageSx, useScaledTypographySx, useToggleExpansionButtonSx } from './blocks.styles';


// configuration
<<<<<<< HEAD
const DEFER_MARKDOWN_PREPROCESS = true; // set to false to render LaTeX inline formulas as they come in, not at the end of the message
const USER_CODE_COLLAPSED_LINES = 15; // longer code in user text starts collapsed, so the words around it stay in view
// import '~/common/util/forceTouchToDoubleClick'; // Future: Mac trackpad: force press → double-click


const _styles = {
  collapsible: {
    // the grid slot of BlocksContainer: stretches or hugs with the grid; minWidth 0 so wide code scrolls inside instead of widening it
    maxWidth: '100%',
    minWidth: 0,
  },
} as const;
=======
const DISABLE_MARKDOWN_PROGRESSIVE_PREPROCESS = true; // set to false to render LaTeX inline formulas as they come in, not at the end of the message
const STREAMING_TAIL_MAX_HIDDEN_CHARS = 280; // safety: stop hiding the post-newline tail if it grows past this (~2 classic tweets)
// import '~/common/util/forceTouchToDoubleClick'; // Future: Mac trackpad: force press → double-click
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d


// To get to the 'ref' version (which doesn't seem to be used anymore, and was used to isolate the source of the bubble bar):
// export const AutoBlocksRenderer = React.forwardRef<HTMLDivElement, BlocksRendererProps>((props, ref) => {
// AutoBlocksRenderer.displayName = 'AutoBlocksRenderer';

export type AutoBlocksCodeRenderVariant = 'outlined' | 'embedded-plain' | 'enhanced';

export type AutoBlocksHtmlRenderVariant = 'show-code' | 'render-at-end' | 'render';

/**
 * Features: collapse/expand, auto-detects HTML, SVG, Code, etc..
 * Used by (and more):
 * - BlockPartText_AutoBlocks - the main text blocks in ChatMessage > CMRenderTreeNodes > *
 * - DocAttachmentFragmentPane - when not editing and with a switch to show text/fenced (which could be rendered)
 * - DiagramsModal - for the diagram blocks
 */
export function AutoBlocksRenderer(props: {
  // required
  text: string;
  fromRole: DMessageRole;

  contentScaling: ContentScaling;
  fitScreen: boolean;
  isMobile: boolean;

  showAsDanger?: boolean;
  showAsItalic?: boolean;

  blocksProcessor?: 'diagram',
  inputAsCodeWithTitle?: string;
  inputAsWordsDiff?: WordsDiff;

  codeRenderVariant?: AutoBlocksCodeRenderVariant /* default: outlined */,
  htmlRenderVariant?: AutoBlocksHtmlRenderVariant /* default: show-code */,
  textRenderVariant: 'markdown' | 'markdown-user' | 'text', // 'markdown-user': typed by a person, see remarkUserText

  /** disables the height collapse of long user text - e.g. print/export trees and document panes render in full */
  disableTextCollapser?: boolean;

  /** The text is still being appended to: render its last block in streaming mode. */
  inFlux?: boolean;

<<<<<<< HEAD
=======
  /**
   * optimization: streaming + last content fragment: clip last md block to last newline
   * to avoid inline-markdown flicker
   */
  optiStreamingLastFragment?: boolean;

  onContextMenu?: (event: React.MouseEvent) => void;
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d
  onDoubleClick?: (event: React.MouseEvent) => void;

  /**
   * If defined, this will replace the Fragment text with the new one.
   */
  setText?: (newText: string) => void;
  /** If defined, attaches the file in the owner. */
  onReattachAsFile?: (file: File) => void;

}) {

  // props-derived state
  const fromAssistant = props.fromRole === 'assistant';
  const fromSystem = props.fromRole === 'system';
  const fromUser = props.fromRole === 'user';
  const userMarkdown = props.textRenderVariant === 'markdown-user';
  const userCommandAsText = userMarkdown && isTextChatCommand(props.text); // plain text renders the command chip

  // state
  const isPureHTML = heuristicIsBlockPureHTML(props.text);
  const fixUserHtmlPaste = fromUser && isPureHTML;
  const collapseUserText = fromUser && !fixUserHtmlPaste && !props.disableTextCollapser;
  const { contentRef, clipSx, isCollapsed, showToggle, handleToggleExpansion } = useHeightCollapser(collapseUserText, props.contentScaling);
  const { text } = props;
  const autoBlocksStable = useAutoBlocksMemoSemiStable(
    text,
    props.inputAsCodeWithTitle || (fixUserHtmlPaste ? 'HTML' : undefined),
    fromSystem,
    props.inputAsWordsDiff,
    props.blocksProcessor === 'diagram',
  );

  // render decay: while in flux this is a live stream of the enclosing zone; the in-flux block reports its parse cost,
  // and renders lighter once the zone is over budget
  const { active: decayActive, onParseCost: decayOnParseCost } = useRenderDecay(props.inFlux === true);

  // handlers
  const { setText } = props;

  // Perf: stabilize text alteration callbacks. During streaming, `text` changes every packet, and we don't want to
  // re-render completed non-last Code/Markdown blocks.
  const curTextRef = React.useRef(text);
  curTextRef.current = text;
<<<<<<< HEAD
  const curBlocksRef = React.useRef(autoBlocksStable);
  curBlocksRef.current = autoBlocksStable;
=======
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d

  const handleReplaceCode = React.useCallback((search: string, replace: string): boolean => {
    if (setText) {
      const text = curTextRef.current;
      const newText = text.replace(search, replace);
      if (newText !== text) {
        setText(newText);
        return true;
      }
    }
    return false;
  }, [setText]);
<<<<<<< HEAD

  const handleDeleteContainingCodeBlock = React.useCallback((code: string, semiStableId: string | undefined) => {
    if (!setText || props.inFlux || !semiStableId) return;
    const block = curBlocksRef.current.find(block => block.bkId === semiStableId);
    if (!block || block.bkt !== 'code-bk' || block.code !== code) return;
    const newText = removeCodeBlockFromText(curTextRef.current, block);
    if (newText !== null)
      setText(newText);
  }, [props.inFlux, setText]);
=======
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d


  // Memo the styles, to minimize re-renders
  const scaledCodeSx = useScaledCodeSx(fromAssistant, props.contentScaling, props.codeRenderVariant || 'outlined');
  const scaledImageSx = useScaledImageSx(props.contentScaling);
  const scaledTypographySx = useScaledTypographySx(props.contentScaling, !!props.showAsDanger, !!props.showAsItalic);
  const toggleExpansionButtonSx = useToggleExpansionButtonSx(props.contentScaling, props.codeRenderVariant || 'outlined');


  const blocksContainer = (
    <BlocksContainer
<<<<<<< HEAD
      ref={contentRef /* measured by the height collapser, when enabled */}
      // data-edit-intent={props.onDoubleClick ? true : undefined /* Future: Mac Force Touch */}
=======
      // ref={ref /* this will assign the ref, now not needed anymore */}
      // data-edit-intent={props.onDoubleClick ? true : undefined /* Future: Mac Force Touch */}
      onContextMenu={props.onContextMenu}
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d
      onDoubleClick={props.onDoubleClick}
    >

      {/* sequence of render components, for each Block */}
      {autoBlocksStable.map((bkInput, index) => {

<<<<<<< HEAD
        // Optimization: Code being written won't get tooltips or snap to page
        const lastBlockInFlux = props.inFlux === true && index === (autoBlocksStable.length - 1);
=======
        // Optimization: only memo the non-currently-rendered components, if the message is still in flux
        const optimizeMemoBeforeLastBlock = props.optiAllowSubBlocksMemo === true && index < (autoBlocksStable.length - 1);
        // Optimization: Code being written won't get tooltips or snap to page
        const optimizeLightweightLastBlock = props.optiAllowSubBlocksMemo === true && index === (autoBlocksStable.length - 1);
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d
        // Optimization: disable the markdown preprocessor on the last block, only do it at the end not while in progress
        const deferPreprocessor = DEFER_MARKDOWN_PREPROCESS && lastBlockInFlux;

        switch (bkInput.bkt) {

          case 'md-bk':
<<<<<<< HEAD
            return (props.textRenderVariant === 'text' || fromSystem || (index === 0 && userCommandAsText)) ? (
=======
            const RenderMarkdownMemoOrNot = optimizeMemoBeforeLastBlock ? RenderMarkdownMemo : RenderMarkdown;
            // streaming smoothness: parse up to last newline only (tail reappears on next newline; full on completion)
            let mdContent = bkInput.content;
            if (props.optiStreamingLastFragment && index === (autoBlocksStable.length - 1)) {
              const lastNewline = bkInput.content.lastIndexOf('\n');
              if (lastNewline >= 0 && bkInput.content.length - lastNewline - 1 < STREAMING_TAIL_MAX_HIDDEN_CHARS)
                mdContent = bkInput.content.slice(0, lastNewline + 1);
            }
            return (props.textRenderVariant === 'text' || fromSystem || isUserCommand) ? (
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d
              // Keep in sync with ScaledPlainTextRenderer
              <RenderPlainText
                key={'txt-bk-' + index}
                content={bkInput.content}
                renderHighlightCommands={index === 0}
                sx={scaledTypographySx}
              />
            ) : (
              // Keep in sync with ScaledMarkdownRenderer
              <RenderMarkdownMemo
                key={'md-bk-' + index}
<<<<<<< HEAD
                content={bkInput.content}
                disablePreprocessor={deferPreprocessor}
                userTextFlavor={userMarkdown}
                lite={lastBlockInFlux && decayActive}
                onParseCost={lastBlockInFlux ? decayOnParseCost : undefined}
                replaceContent={!setText ? undefined : handleReplaceCode}
=======
                content={mdContent}
                disablePreprocessor={optimizeDisableProcessorsOnLast}
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d
                sx={scaledTypographySx}
              />
            );

          case 'code-bk':
            // Keep the component type stable across fence closure, completion and resume.
            // Content controls the frame, while the renderer keeps its DOM, iframe and toggles.
            const lowerCaseTitle = bkInput.title.toLowerCase();
            const isDiagram = lowerCaseTitle === BLOCK_CODE_MERMAID_TITLE || lowerCaseTitle === BLOCK_CODE_PLANTUML_TITLE || lowerCaseTitle === BLOCK_CODE_VND_AGI_CHARTJS;
            const frameless = isDiagram
              ? !bkInput.isPartial // diagrams: framed and collapsed while written, bare once they render
              : (bkInput.isPartial && lastBlockInFlux) || (!bkInput.title && bkInput.lines <= 3) || lowerCaseTitle === BLOCK_CODE_SVG_TITLE;
            const startCollapsed = (isDiagram && bkInput.isPartial) || fixUserHtmlPaste || (collapseUserText && bkInput.lines > USER_CODE_COLLAPSED_LINES);

            return props.codeRenderVariant === 'enhanced' ? (
              <EnhancedRenderCodeMemo
                // EnhancedRenderCode props
                frameless={frameless}
                contentScaling={props.contentScaling}
                initialIsCollapsed={startCollapsed}
                isMobile={props.isMobile}
                noApplyButton={props.blocksProcessor === 'diagram' || fromUser}
                // RenderCode pass through
                key={'code-bk-' + index}
                semiStableId={bkInput.bkId}
                code={bkInput.code} title={bkInput.title} isPartial={bkInput.isPartial}
                fitScreen={props.fitScreen}
<<<<<<< HEAD
                initialRenderHTML={props.htmlRenderVariant === 'render' || (props.htmlRenderVariant === 'render-at-end' && !bkInput.isPartial)}
                noCopyButton={props.blocksProcessor === 'diagram'}
                optimizeLightweight={lastBlockInFlux}
                onDeleteContainingCodeBlock={!setText || props.inFlux || bkInput.isPartial || bkInput.sourceStart === undefined ? undefined : handleDeleteContainingCodeBlock}
                onReattachAsFile={props.onReattachAsFile}
                onReplaceInCode={!setText ? undefined : handleReplaceCode}
=======
                isMobile={props.isMobile}
                initialShowHTML={props.showUnsafeHtmlCode}
                initialIsCollapsed={enhancedStartCollapsed}
                noCopyButton={props.blocksProcessor === 'diagram' || isTextCollapsed}
                optimizeLightweight={optimizeLightweightLastBlock}
                onReplaceInCode={(!setText || isTextCollapsed) ? undefined : handleReplaceCode}
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d
                codeSx={scaledCodeSx}
              />
            ) : (
              <RenderCodeMemo
                key={'code-bk-' + index}
                semiStableId={bkInput.bkId}
                code={bkInput.code} title={bkInput.title} isPartial={bkInput.isPartial}
                fitScreen={props.fitScreen}
<<<<<<< HEAD
                initialRenderHTML={props.htmlRenderVariant === 'render' || (props.htmlRenderVariant === 'render-at-end' && !bkInput.isPartial)}
                noCopyButton={props.blocksProcessor === 'diagram'}
                optimizeLightweight={lastBlockInFlux}
                onReattachAsFile={props.onReattachAsFile}
                onReplaceInCode={!setText ? undefined : handleReplaceCode}
=======
                initialShowHTML={props.showUnsafeHtmlCode /* && !bkInput.isPartial NOTE: with this, it would be only auto-rendered at the end, preventing broken renders */}
                noCopyButton={props.blocksProcessor === 'diagram' || isTextCollapsed}
                optimizeLightweight={optimizeLightweightLastBlock}
                onReplaceInCode={(!setText || isTextCollapsed) ? undefined : handleReplaceCode}
>>>>>>> 98238cdbe3eaa47ed17bf788727e8a367094f84d
                sx={scaledCodeSx}
              />
            );

          case 'dang-html-bk':
            return (
              <RenderDangerousHtml
                key={'dang-html-bk-' + index}
                html={bkInput.html}
                sx={scaledCodeSx}
              />
            );

          case 'img-url-bk':
            return (
              <RenderImageURL
                key={'img-url-bk-' + index}
                imageURL={bkInput.url}
                expandableText={bkInput.alt}
                onImageRegenerate={undefined /* we'd need to have selective fragment editing as there could be many of these URL images in a fragment */}
                scaledImageSx={scaledImageSx}
                variant='content-part'
              />
            );

          case 'txt-diffs-bk':
            return (
              <RenderWordsDiff
                key={'txt-diffs-bk-' + index}
                wordsDiff={bkInput.wordsDiff}
                sx={scaledTypographySx}
              />
            );
        }
      })}

    </BlocksContainer>
  );

  if (!collapseUserText)
    return blocksContainer;

  // long user text: clipped by height, with the toggle outside the clip; stable structure, so measuring never remounts blocks
  return (
    <Box sx={_styles.collapsible}>
      <Box sx={clipSx}>
        {blocksContainer}
      </Box>
      {showToggle && (
        <ToggleExpansionButton
          color={props.codeRenderVariant === 'embedded-plain' ? 'neutral' : undefined}
          isCollapsed={isCollapsed}
          onToggle={handleToggleExpansion}
          sx={toggleExpansionButtonSx}
        />
      )}
    </Box>
  );
}
