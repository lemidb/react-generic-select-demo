// src/components/GenericMultiSelect/GenericMultiSelect.tsx
import * as React2 from "react";
import { useEffect as useEffect2, useRef, useState as useState2 } from "react";
import { cva } from "class-variance-authority";
import {
  CheckIcon,
  ChevronDown,
  Loader2,
  WandSparkles,
  XCircle,
  XIcon
} from "lucide-react";
import { cn } from "@/lib/utils";

// src/utils/use-debounce.ts
import * as React from "react";
function useDebounce(value, delay = 500) {
  const [debouncedValue, setDebouncedValue] = React.useState(value);
  React.useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]);
  return debouncedValue;
}

// src/components/GenericMultiSelect/GenericMultiSelect.tsx
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { jsx, jsxs } from "react/jsx-runtime";
var multiSelectVariants = cva(
  "m-1 transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110",
  {
    variants: {
      variant: {
        default: "border-foreground/10 text-foreground bg-card hover:bg-card/80",
        secondary: "border-foreground/10 bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/80 border-transparent",
        inverted: "inverted"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);
var GenericMultiSelectBase = React2.forwardRef(
  ({
    options,
    valueKey,
    getOptionLabel,
    renderOption,
    placeholder = "Select options",
    onValueChange,
    setAlternativeValue,
    defaultValue = [],
    animation = 0,
    maxCount = 3,
    modalPopover = false,
    asChild = false,
    className,
    variant = "secondary",
    onLoadMore,
    hasNextPage,
    isFetchingNextPage,
    onSearchChange,
    isLoading,
    ...props
  }, ref) => {
    const [selectedOptions, setSelectedOptions] = useState2(defaultValue);
    const [isPopoverOpen, setIsPopoverOpen] = useState2(false);
    const [isAnimating, setIsAnimating] = useState2(false);
    const scrollRef = useRef(null);
    const inputRef = useRef(null);
    const [localSearch, setLocalSearch] = useState2("");
    const debouncedSearch = useDebounce(localSearch, 300);
    const isFetchingNextPageRef = useRef(isFetchingNextPage);
    useEffect2(() => {
      isFetchingNextPageRef.current = isFetchingNextPage;
    }, [isFetchingNextPage]);
    const selectedValues = selectedOptions.map((option) => option[valueKey]);
    useEffect2(() => {
      if (!isPopoverOpen) {
        setLocalSearch("");
      }
    }, [isPopoverOpen]);
    useEffect2(() => {
      if (onSearchChange) {
        onSearchChange(debouncedSearch);
      }
    }, [debouncedSearch, onSearchChange]);
    const toggleOption = (option) => {
      const newSelected = selectedOptions.some(
        (o) => o[valueKey] === option[valueKey]
      ) ? selectedOptions.filter((o) => o[valueKey] !== option[valueKey]) : [...selectedOptions, option];
      setSelectedOptions(newSelected);
      onValueChange(newSelected.map((o) => o[valueKey]));
      setAlternativeValue == null ? void 0 : setAlternativeValue(newSelected);
    };
    const handleClear = () => {
      setSelectedOptions([]);
      onValueChange([]);
      setAlternativeValue == null ? void 0 : setAlternativeValue([]);
    };
    const clearExtraOptions = () => {
      const newSelected = selectedOptions.slice(0, maxCount);
      setSelectedOptions(newSelected);
      onValueChange(newSelected.map((o) => o[valueKey]));
      setAlternativeValue == null ? void 0 : setAlternativeValue(newSelected);
    };
    const toggleAll = () => {
      if (selectedOptions.length === options.length) {
        handleClear();
      } else {
        setSelectedOptions(options);
        onValueChange(options.map((o) => o[valueKey]));
        setAlternativeValue == null ? void 0 : setAlternativeValue(options);
      }
    };
    useEffect2(() => {
      let removeListeners;
      const timeout = setTimeout(() => {
        const container = scrollRef.current;
        if (!container || !hasNextPage || !onLoadMore) return;
        const handleScroll = () => {
          if (!hasNextPage || isFetchingNextPageRef.current) return;
          const { scrollTop, scrollHeight, clientHeight } = container;
          const atBottom = scrollTop + clientHeight >= scrollHeight - 5;
          if (atBottom && !isLoading && !isFetchingNextPageRef.current) {
            onLoadMore();
          }
        };
        const handleWheel = (e) => {
          e.preventDefault();
          const newScrollTop = container.scrollTop + e.deltaY;
          container.scrollTop = newScrollTop;
          if (!isLoading) handleScroll();
        };
        container.addEventListener("scroll", handleScroll);
        container.addEventListener("wheel", handleWheel, { passive: false });
        removeListeners = () => {
          container.removeEventListener("scroll", handleScroll);
          container.removeEventListener("wheel", handleWheel);
        };
      }, 10);
      return () => {
        clearTimeout(timeout);
        removeListeners == null ? void 0 : removeListeners();
      };
    }, [isPopoverOpen, hasNextPage, isFetchingNextPage, onLoadMore, isLoading]);
    return /* @__PURE__ */ jsxs(
      Popover,
      {
        open: isPopoverOpen,
        onOpenChange: (open) => {
          setIsPopoverOpen(open);
          if (!open && onSearchChange) {
            onSearchChange("");
          }
        },
        modal: modalPopover,
        children: [
          /* @__PURE__ */ jsx(PopoverTrigger, { asChild: true, children: /* @__PURE__ */ jsx(
            Button,
            {
              ref,
              ...props,
              onClick: () => setIsPopoverOpen(!isPopoverOpen),
              className: cn(
                "flex h-auto min-h-10 w-full items-center justify-between rounded-md border bg-inherit p-1 hover:bg-inherit [&_svg]:pointer-events-auto",
                className
              ),
              children: selectedOptions.length > 0 ? /* @__PURE__ */ jsxs("div", { className: "flex w-full items-center justify-between", children: [
                /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center", children: [
                  selectedOptions.slice(0, maxCount).map((option, index) => /* @__PURE__ */ jsxs(
                    Badge,
                    {
                      className: cn(
                        isAnimating ? "animate-bounce" : "",
                        multiSelectVariants({ variant })
                      ),
                      style: { animationDuration: `${animation}s` },
                      children: [
                        getOptionLabel(option),
                        /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx(
                          XCircle,
                          {
                            className: "ml-2 h-4 w-4 cursor-pointer",
                            onClick: (e) => {
                              e.stopPropagation();
                              toggleOption(option);
                            }
                          }
                        ) })
                      ]
                    },
                    index
                  )),
                  selectedOptions.length > maxCount && /* @__PURE__ */ jsxs(
                    Badge,
                    {
                      className: cn(
                        "text-foreground border-foreground/1 bg-transparent hover:bg-transparent",
                        isAnimating ? "animate-bounce" : "",
                        multiSelectVariants({ variant })
                      ),
                      style: { animationDuration: `${animation}s` },
                      children: [
                        `+ ${selectedOptions.length - maxCount} more`,
                        /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx(
                          XCircle,
                          {
                            className: "ml-2 h-4 w-4 cursor-pointer",
                            onClick: (e) => {
                              e.stopPropagation();
                              clearExtraOptions();
                            }
                          }
                        ) })
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ jsx(
                    XIcon,
                    {
                      className: "text-muted-foreground mx-2 h-4 cursor-pointer",
                      onClick: (e) => {
                        e.stopPropagation();
                        handleClear();
                      }
                    }
                  ),
                  /* @__PURE__ */ jsx(
                    Separator,
                    {
                      orientation: "vertical",
                      className: "flex h-full min-h-6"
                    }
                  ),
                  /* @__PURE__ */ jsx(ChevronDown, { className: "text-muted-foreground mx-2 h-4 cursor-pointer" })
                ] })
              ] }) : /* @__PURE__ */ jsxs("div", { className: "mx-auto flex w-full items-center justify-between", children: [
                /* @__PURE__ */ jsx("span", { className: "text-muted-foreground mx-3", children: placeholder }),
                /* @__PURE__ */ jsx(ChevronDown, { className: "text-muted-foreground mx-2 h-4 cursor-pointer" })
              ] })
            }
          ) }),
          /* @__PURE__ */ jsx(PopoverContent, { className: "w-[300px] p-0", align: "start", children: /* @__PURE__ */ jsxs(Command, { children: [
            onSearchChange ? /* @__PURE__ */ jsx(
              Input,
              {
                type: "text",
                ref: inputRef,
                placeholder: "Search...",
                value: localSearch,
                onChange: (e) => setLocalSearch(e.target.value)
              }
            ) : /* @__PURE__ */ jsx(CommandInput, { placeholder: "Search ..." }),
            /* @__PURE__ */ jsxs(
              CommandList,
              {
                ref: scrollRef,
                className: "max-h-[300px] overflow-y-auto",
                children: [
                  /* @__PURE__ */ jsxs(CommandGroup, { children: [
                    /* @__PURE__ */ jsxs(
                      CommandItem,
                      {
                        onSelect: toggleAll,
                        className: "cursor-pointer",
                        children: [
                          /* @__PURE__ */ jsx(
                            "div",
                            {
                              className: cn(
                                "border-primary mr-2 flex h-4 w-4 items-center justify-center rounded-sm border",
                                options.length > 0 && selectedOptions.length === options.length ? "bg-primary text-primary-foreground" : "opacity-50 [&_svg]:invisible"
                              ),
                              children: /* @__PURE__ */ jsx(CheckIcon, { className: "h-4 w-4 text-current" })
                            }
                          ),
                          /* @__PURE__ */ jsx("span", { children: "(Select All)" })
                        ]
                      },
                      "all"
                    ),
                    options.map((option, idx) => {
                      const isSelected = selectedOptions.some(
                        (o) => o[valueKey] === option[valueKey]
                      );
                      return /* @__PURE__ */ jsxs(
                        CommandItem,
                        {
                          ...renderOption ? {
                            value: String(option[valueKey]),
                            keywords: [getOptionLabel(option)]
                          } : {},
                          onSelect: () => toggleOption(option),
                          className: "cursor-pointer",
                          children: [
                            /* @__PURE__ */ jsx(
                              "div",
                              {
                                className: cn(
                                  "border-primary mr-2 flex h-4 w-4 items-center justify-center rounded-sm border",
                                  isSelected ? "bg-primary text-primary-foreground" : "opacity-50 [&_svg]:invisible"
                                ),
                                children: /* @__PURE__ */ jsx(CheckIcon, { className: "h-4 w-4 text-current" })
                              }
                            ),
                            renderOption ? renderOption(option, { selected: isSelected }) : /* @__PURE__ */ jsx("span", { children: getOptionLabel(option) })
                          ]
                        },
                        idx
                      );
                    }),
                    isFetchingNextPage ? /* @__PURE__ */ jsxs("div", { className: "text-muted-foreground flex items-center justify-center gap-2 p-2 text-center text-xs", children: [
                      /* @__PURE__ */ jsx(Loader2, { className: "text-primary h-4 w-4 animate-spin" }),
                      "Loading more..."
                    ] }) : hasNextPage ? /* @__PURE__ */ jsx("div", { className: "text-muted-foreground p-2 text-center text-xs", children: "Scroll to load more" }) : options.length > 0 ? /* @__PURE__ */ jsx("div", { className: "text-muted-foreground p-2 text-center text-xs", children: "No more results" }) : null
                  ] }),
                  /* @__PURE__ */ jsx(CommandSeparator, {})
                ]
              }
            )
          ] }) }),
          animation > 0 && selectedValues.length > 0 && /* @__PURE__ */ jsx(
            WandSparkles,
            {
              className: cn(
                "text-foreground bg-background my-2 h-3 w-3 cursor-pointer",
                isAnimating ? "" : "text-muted-foreground"
              ),
              onClick: () => setIsAnimating(!isAnimating)
            }
          )
        ]
      }
    );
  }
);
GenericMultiSelectBase.displayName = "GenericMultiSelect";
var GenericMultiSelect = GenericMultiSelectBase;

// src/components/GenericSingleSelect/GenericSingleSelect.tsx
import { useEffect as useEffect3, useRef as useRef2, useState as useState3 } from "react";
import { Check, ChevronsUpDown, Loader2 as Loader22 } from "lucide-react";
import { cn as cn2 } from "@/lib/utils";
import { Button as Button2 } from "@/components/ui/button";
import {
  Command as Command2,
  CommandEmpty,
  CommandGroup as CommandGroup2,
  CommandInput as CommandInput2,
  CommandItem as CommandItem2,
  CommandList as CommandList2
} from "@/components/ui/command";
import {
  Popover as Popover2,
  PopoverContent as PopoverContent2,
  PopoverTrigger as PopoverTrigger2
} from "@/components/ui/popover";
import { jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
function GenericSingleSelect({
  options,
  valueKey,
  labelKey,
  renderOption,
  value,
  defaultValue,
  placeholder = "Select an option",
  onValueChange,
  onSearchChange,
  onLoadMore,
  hasNextPage,
  isFetchingNextPage,
  isLoading,
  className,
  displayClassName
}) {
  const [localSearch, setLocalSearch] = useState3("");
  const [isOpen, setIsOpen] = useState3(false);
  const scrollRef = useRef2(null);
  const debouncedSearch = useDebounce(localSearch, 300);
  const isFetchingNextPageRef = useRef2(isFetchingNextPage);
  useEffect3(() => {
    isFetchingNextPageRef.current = isFetchingNextPage;
  }, [isFetchingNextPage]);
  useEffect3(() => {
    if (onSearchChange && isOpen) {
      onSearchChange(debouncedSearch);
    }
  }, [debouncedSearch, onSearchChange, isOpen]);
  useEffect3(() => {
    if (!isOpen) {
      setLocalSearch("");
    }
  }, [isOpen]);
  useEffect3(() => {
    let removeListeners;
    const timeout = setTimeout(() => {
      const container = scrollRef.current;
      if (!container || !onLoadMore) return;
      const handleScroll = () => {
        if (!hasNextPage || isFetchingNextPageRef.current) return;
        const { scrollTop, scrollHeight, clientHeight } = container;
        const atBottom = scrollTop + clientHeight >= scrollHeight - 5;
        if (atBottom && !isLoading && !isFetchingNextPageRef.current) {
          onLoadMore();
        }
      };
      const handleWheel = (e) => {
        const { scrollTop, scrollHeight, clientHeight } = container;
        const atBottom = scrollTop + clientHeight >= scrollHeight - 5;
        const atTop = scrollTop <= 5;
        if (atBottom && e.deltaY > 0 && !hasNextPage || atTop && e.deltaY < 0) {
          return;
        }
        e.preventDefault();
        container.scrollTop += e.deltaY;
        if (!isLoading) {
          handleScroll();
        }
      };
      container.addEventListener("scroll", handleScroll);
      container.addEventListener("wheel", handleWheel, { passive: false });
      removeListeners = () => {
        container.removeEventListener("scroll", handleScroll);
        container.removeEventListener("wheel", handleWheel);
      };
    }, 10);
    return () => {
      clearTimeout(timeout);
      removeListeners == null ? void 0 : removeListeners();
    };
  }, [isOpen, hasNextPage, isFetchingNextPage, onLoadMore, isLoading]);
  const selectedOption = options.find((option) => option[valueKey] === value);
  const filteredOptions = onSearchChange || !debouncedSearch.trim() ? options : options.filter((option) => {
    var _a, _b;
    const label = String((_a = option[labelKey]) != null ? _a : "");
    const optionValue = String((_b = option[valueKey]) != null ? _b : "");
    const term = debouncedSearch.toLowerCase().trim();
    return label.toLowerCase().includes(term) || optionValue.toLowerCase().includes(term);
  });
  return /* @__PURE__ */ jsxs2(Popover2, { open: isOpen, onOpenChange: setIsOpen, children: [
    /* @__PURE__ */ jsx2(PopoverTrigger2, { asChild: true, children: /* @__PURE__ */ jsxs2(
      Button2,
      {
        variant: "outline",
        role: "combobox",
        "aria-expanded": isOpen,
        className: cn2("w-full justify-between", className),
        children: [
          selectedOption ? /* @__PURE__ */ jsx2("span", { className: "truncate", children: String(selectedOption[labelKey]) }) : defaultValue ? /* @__PURE__ */ jsx2("span", { className: "truncate", children: defaultValue[labelKey] }) : /* @__PURE__ */ jsx2("span", { className: "text-muted-foreground", children: placeholder }),
          /* @__PURE__ */ jsx2(ChevronsUpDown, { className: "ml-2 h-4 w-4 shrink-0 opacity-50" })
        ]
      }
    ) }),
    /* @__PURE__ */ jsx2(PopoverContent2, { className: "w-full p-0", children: /* @__PURE__ */ jsxs2(Command2, { shouldFilter: false, children: [
      /* @__PURE__ */ jsx2(
        CommandInput2,
        {
          placeholder: "Search...",
          value: localSearch,
          onValueChange: setLocalSearch,
          className: "pl-8"
        }
      ),
      /* @__PURE__ */ jsxs2(
        CommandList2,
        {
          ref: scrollRef,
          className: cn2(
            `max-h-[300px] max-w-72 overflow-y-auto`,
            displayClassName
          ),
          children: [
            filteredOptions.length === 0 ? isLoading ? null : /* @__PURE__ */ jsx2(CommandEmpty, { children: "No results found" }) : /* @__PURE__ */ jsx2(CommandGroup2, { children: filteredOptions.map((option) => {
              const isSelected = option[valueKey] === value;
              return /* @__PURE__ */ jsxs2(
                CommandItem2,
                {
                  value: String(option[valueKey]),
                  onSelect: () => {
                    onValueChange(isSelected ? null : option[valueKey]);
                    setIsOpen(false);
                  },
                  children: [
                    /* @__PURE__ */ jsx2(
                      Check,
                      {
                        className: cn2(
                          "mr-2 h-4 w-4",
                          isSelected ? "opacity-100" : "opacity-0"
                        )
                      }
                    ),
                    renderOption ? renderOption(option, { selected: isSelected }) : /* @__PURE__ */ jsx2("span", { className: "text-wrap", children: String(option[labelKey]) })
                  ]
                },
                String(option[valueKey])
              );
            }) }),
            isLoading ? /* @__PURE__ */ jsxs2("div", { className: "text-muted-foreground flex items-center justify-center gap-2 p-2 text-center text-xs", children: [
              /* @__PURE__ */ jsx2(Loader22, { className: "text-primary h-4 w-4 animate-spin" }),
              "Loading more..."
            ] }) : hasNextPage ? /* @__PURE__ */ jsx2("div", { className: "text-muted-foreground p-2 text-center text-xs", children: "Scroll to load more" }) : filteredOptions.length > 0 ? /* @__PURE__ */ jsx2("div", { className: "text-muted-foreground p-2 text-center text-xs", children: "No more results" }) : null
          ]
        }
      )
    ] }) })
  ] });
}
export {
  GenericMultiSelect,
  GenericSingleSelect
};
//# sourceMappingURL=index.mjs.map