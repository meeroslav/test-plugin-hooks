# TestPluginHooks

Expected this:
```sh
NX_DAEMON=false NX_TUI=false NX_CACHE_PROJECT_GRAPH=false NX_ISOLATE_PLUGINS=true pnpm nx affected -t lint --verbose --skip-nx-cache 
```

to have printed:
```terminal
Plugin loading...
Function not implemented.
preTasksExecution
postTasksExecution
```

But none of that is printed?!
