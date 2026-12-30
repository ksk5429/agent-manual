-- Texts to paste get the same box and the same Copy button as code.
function CodeBlock(el)
  if quarto.doc.is_format("html") and (#el.classes == 0 or el.classes:includes("text")) then el.classes = pandoc.List({ "default" }); return el end
end

-- At the end of each page: the same page as plain text for AI readers.
function Pandoc(doc)
  if not quarto.doc.is_format("html") then return nil end
  local name = pandoc.path.split_extension(pandoc.path.filename(quarto.doc.input_file))
  if name == "404" then return nil end
  doc.blocks:insert(pandoc.Div(pandoc.Para({
    pandoc.Str("For AI readers: "), pandoc.Link("this page as plain text", "md/" .. name .. ".md"),
    pandoc.Str(", "), pandoc.Link("the whole manual in one file", "AGENT_MANUAL.md"),
    pandoc.Str(", "), pandoc.Link("the list of all pages", "llms.txt"), pandoc.Str(".") }), pandoc.Attr("", { "am-plain" })))
  return doc
end
