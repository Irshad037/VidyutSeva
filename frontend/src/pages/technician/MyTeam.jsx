
import { useState } from "react";
import {
  AlertCircle,
  Building2,
  Mail,
  MapPin,
  Phone,
  RefreshCw,
  ShieldCheck,
  Users,
  UserRound,
  ArrowLeft,
  ChevronRight,
} from "lucide-react";

import { useMyTeam } from "../../hooks/technician/useMyTeam";
import Layout from "../../layouts/Layout";

const getInitials = (name = "") => {
  return name
    .trim()
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
};

const formatLabel = (value = "") => {
  return value
    .replaceAll("_", " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
};

// Member card
const MemberCard = ({ member, isTeamLead = false }) => {
  return (
    <div className="rounded-xl border border-border bg-card-blur p-5 transition hover:shadow-md">
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-background font-semibold text-primary border border-border">
          {getInitials(member.name)}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-semibold text-primary">
              {member.name}
            </h3>

            {isTeamLead && (
              <span className="rounded-full bg-[#F6B317]/20 px-2.5 py-1 text-xs font-medium text-background">
                Team Lead
              </span>
            )}
          </div>

          <p className="mt-1 text-sm text-gray-500">
            {formatLabel(member.designation || "Team Member")}
          </p>
        </div>
      </div>

      <div className="mt-5 space-y-3 border-t border-gray-100 pt-4">
        {member.email && (
          <a
            href={`mailto:${member.email}`}
            className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary-hover"
          >
            <Mail size={16} />
            <span className="break-all">{member.email}</span>
          </a>
        )}

        {member.phone && (
          <a
            href={`tel:${member.phone}`}
            className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary-hover"
          >
            <Phone size={16} />
            <span>{member.phone}</span>
          </a>
        )}

        {member.status && (
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <ShieldCheck size={16} />
            <span>{formatLabel(member.status)}</span>
          </div>
        )}
      </div>
    </div>
  );
};

// Team card
const TeamCard = ({ team, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="group w-full rounded-xl border border-border bg-card-blur p-5 text-left transition hover:-translate-y-1 hover:border-[#61197B]/40 hover:shadow-lg"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-background text-primary">
          <Users size={24} />
        </div>

        <ChevronRight
          size={20}
          className="text-primary transition group-hover:translate-x-1 group-hover:text-primary-hover"
        />
      </div>

      <h3 className="mt-5 text-lg font-bold text-primary">
        {team.name}
      </h3>

      <div className="mt-3 space-y-2">
        <p className="flex items-center gap-2 text-sm text-gray-500">
          <Building2 size={15} />
          {formatLabel(team.department || "Not specified")}
        </p>

        <p className="flex items-center gap-2 text-sm text-gray-500">
          <MapPin size={15} />
          {team.workLocation || "Not specified"}
        </p>

        <p className="flex items-center gap-2 text-sm text-gray-500">
          <Users size={15} />
          {team.members?.length || 0} Members
        </p>
      </div>

      <div className="mt-5 border-t border-gray-100 pt-4">
        <p className="text-sm font-medium text-primary">
          View Team Details
        </p>
      </div>
    </button>
  );
};

const MyTeam = () => {
  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useMyTeam();

  const [selectedTeamId, setSelectedTeamId] = useState(null);

  const teams = data?.teams || data?.data?.teams || [];

  const selectedTeam = teams.find(
    (team) => team._id === selectedTeamId
  );

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background p-6">
        <div className="mb-6 h-8 w-48 animate-pulse rounded bg-card" />

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-56 animate-pulse rounded-xl bg-card"
            />
          ))}
        </div>
      </div>
    );
  }

  // Error state
  if (isError && error?.response?.status !== 404) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center bg-background px-5 text-center">
        <AlertCircle size={45} className="mb-4 text-red-500" />

        <h2 className="text-xl font-semibold text-primary">
          Unable to load your teams
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Something went wrong while fetching your team details.
        </p>

        <button
          onClick={() => refetch()}
          className="mt-5 flex items-center gap-2 rounded-lg bg-[#61197B] px-5 py-2.5 text-white hover:bg-[#4d1262]"
        >
          <RefreshCw size={16} />
          Try Again
        </button>
      </div>
    );
  }

  // Empty state
  if (teams.length === 0) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center bg-background px-5 text-center">
        <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#61197B]/10">
          <Users size={36} className="text-[#61197B]" />
        </div>

        <h2 className="text-xl font-semibold text-primary">
          You haven't been assigned to any team yet
        </h2>

        <p className="mt-2 max-w-md text-sm text-gray-500">
          Once the administrator assigns you to a team, your team
          details and member information will appear here.
        </p>

        <button
          onClick={() => refetch()}
          className="mt-5 flex items-center gap-2 rounded-lg border border-[#61197B] px-4 py-2 text-sm font-medium text-[#61197B] hover:bg-[#61197B]/5"
        >
          <RefreshCw size={15} />
          Refresh
        </button>
      </div>
    );
  }

  // Selected team details
  if (selectedTeam) {
    const members = selectedTeam.members || [];

    const teamLead =
      selectedTeam.teamLead &&
      typeof selectedTeam.teamLead === "object"
        ? selectedTeam.teamLead
        : members.find(
            (member) =>
              member._id === selectedTeam.teamLead
          );

    const otherMembers = members.filter(
      (member) => member._id !== teamLead?._id
    );

    return (
      <div className="min-h-screen bg-background p-4 sm:p-6 lg:p-8">
        {/* Back button and heading */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div>
            <button
              onClick={() => setSelectedTeamId(null)}
              className="mb-3 flex items-center gap-2 text-sm font-medium text-primary hover:underline"
            >
              <ArrowLeft size={16} />
              Back to My Teams
            </button>

            <h1 className="text-2xl font-bold text-primary">
              {selectedTeam.name}
            </h1>

            <p className="mt-1 text-sm text-muted-foreground">
              Team information and assigned members.
            </p>
          </div>

          <button
            onClick={() => refetch()}
            disabled={isFetching}
            className="flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-medium text-primary hover:bg-primary-hover disabled:opacity-60"
          >
            <RefreshCw
              size={16}
              className={isFetching ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>

        {/* Team overview */}
        <div className="overflow-hidden rounded-2xl bg-card text-background shadow-sm border border-border">
          <div className="p-6 sm:p-8">
            <span className="rounded-full bg-background px-3 py-1 text-xs font-medium text-primary">
              Assigned Team
            </span>

            <h2 className="mt-4 text-2xl font-bold sm:text-3xl text-primary">
              {selectedTeam.name}
            </h2>

            <div className="mt-8 grid gap-5 border-t border-white/20 pt-6 sm:grid-cols-3">
              <div>
                <div className="flex items-center gap-2 text-sm text-foreground">
                  <Building2 size={16} />
                  Department
                </div>
                <p className="mt-2 font-semibold text-primary">
                  {formatLabel(selectedTeam.department || "Not specified")}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-sm text-foreground">
                  <MapPin size={16} />
                  Work Location
                </div>
                <p className="mt-2 font-semibold text-primary">
                  {selectedTeam.workLocation || "Not specified"}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-sm text-foreground">
                  <Users size={16} />
                  Total Members
                </div>
                <p className="mt-2 font-semibold text-primary">
                  {members.length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Team lead */}
        <section className="mt-8">
          <div className="mb-4 flex items-center gap-2">
            <ShieldCheck size={21} className="text-primary" />
            <h2 className="text-lg font-bold text-primary">
              Team Lead
            </h2>
          </div>

          {teamLead ? (
            <div className="max-w-md">
              <MemberCard member={teamLead} isTeamLead />
            </div>
          ) : (
            <p className="rounded-xl border border-dashed border-gray-300 bg-white p-5 text-sm text-gray-500">
              No team lead has been assigned yet.
            </p>
          )}
        </section>

        {/* Team members */}
        <section className="mt-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Users size={21} className="text-primary" />
              <h2 className="text-lg font-bold text-primary">
                Team Members
              </h2>
            </div>

            <span className="rounded-full bg-card-blur px-3 py-1 text-sm font-medium text-primary">
              {otherMembers.length} Members
            </span>
          </div>

          {otherMembers.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {otherMembers.map((member) => (
                <MemberCard key={member._id} member={member} />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-gray-300 bg-white p-8 text-center">
              <UserRound
                size={32}
                className="mx-auto mb-3 text-gray-400"
              />
              <p className="font-medium text-primary">
                No other team members
              </p>
              <p className="mt-1 text-sm text-gray-500">
                You are currently the only member in this team.
              </p>
            </div>
          )}
        </section>
      </div>
    );
  }

  // All assigned teams
  return (
    <Layout currTitle="My-Team">
      <div className="min-h-screen bg-background p-4 sm:p-6 lg:p-8">
        {/* Page heading */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-primary">
              My Teams
            </h1>

            <p className="mt-1 text-sm text-muted-foreground">
              View all your assigned teams and connect with your teammates.
            </p>
          </div>

          <button
            onClick={() => refetch()}
            disabled={isFetching}
            className="cursor-pointer flex items-center gap-2 rounded-lg border border-border bg-primary px-4 py-2.5 text-sm font-medium text-background hover:bg-primary-hover disabled:opacity-60"
          >
            <RefreshCw
              size={16}
              className={isFetching ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>

        {/* Team summary */}
        <div className="mb-7 rounded-2xl bg-primary p-6 text-background sm:p-8">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl  text-primary  bg-background border-2 border-border">
              <Users size={30} />
            </div>

            <div>
              <p className="text-sm text-muted">
                Your Assignments
              </p>
              <h2 className="text-3xl font-bold">
                {teams.length} {teams.length === 1 ? "Team" : "Teams"}
              </h2>
            </div>
          </div>

          <p className="mt-5 text-sm text-">
            You can be part of multiple teams. Select a team below to
            view its details and members.
          </p>
        </div>

        {/* Teams list */}
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-primary">
            Assigned Teams
          </h2>

          <span className="text-sm text-muted-foreground">
            {teams.length} Total
          </span>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {teams.map((team) => (
            <TeamCard
              key={team._id}
              team={team}
              onClick={() => setSelectedTeamId(team._id)}
            />
          ))}
        </div>
      </div>
    </Layout>
    
  );
};

export default MyTeam;
