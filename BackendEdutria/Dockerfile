# 1. Capa de compilación (Trae las herramientas de .NET)
FROM mcr.microsoft.com/dotnet/sdk:9.0 AS build
WORKDIR /src
COPY ["BackendEdutria.csproj", "./"]
RUN dotnet restore "./BackendEdutria.csproj"
COPY . .
RUN dotnet publish "BackendEdutria.csproj" -c Release -o /app/publish

# 2. Capa de ejecución (Crea la imagen final ligera)
FROM mcr.microsoft.com/dotnet/aspnet:9.0
WORKDIR /app
COPY --from=build /app/publish .
ENTRYPOINT ["dotnet", "BackendEdutria.dll"]